import Foundation
import Security

/// The hub sign-in cookies the notification service extension needs to ask a hub to prepare a
/// planner briefing (docs/public/SECURITY.md, "Notification service extension"). The app copies
/// the session and device cookies of each hub out of its web view into a Keychain access group
/// shared only with its own extension; the extension reads them for one request. Device-only,
/// never synchronized, readable after the first unlock (a push can arrive while locked).
/// Compiled into the app and the extension.
enum HubSessionShare {
    static let service = "app.hemmia.hubsessions"
    /// Cookies a hub request needs: the session (decrypts the user's data key) and the device gate.
    static let cookieNames: Set<String> = [
        "__Host-hemmia_session", "__Host-kchat_session", "__Host-hemmia_device", "__Host-kchat_device",
    ]
    private static let sessionNames: Set<String> = ["__Host-hemmia_session", "__Host-kchat_session"]
    private static let maxChars = 2048

    /// host[:port] of a hub, as the app stores it.
    static func isHubHost(_ host: String) -> Bool {
        return host.range(of: #"^[a-z0-9.-]{1,253}(:[0-9]{1,5})?$"#, options: .regularExpression) != nil
    }

    /// "<team prefix>app.hemmia.hubsessions", from Info.plist (set from the build settings).
    private static var accessGroup: String? {
        guard let g = Bundle.main.object(forInfoDictionaryKey: "HemmiaKeychainGroup") as? String,
            !g.isEmpty, !g.hasPrefix("$")
        else { return nil }
        return g
    }

    private static func query(_ host: String?) -> [String: Any]? {
        guard let group = accessGroup else { return nil }
        var q: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword,
            kSecAttrService as String: service,
            kSecAttrAccessGroup as String: group,
            kSecAttrSynchronizable as String: kCFBooleanFalse as Any,
        ]
        if let host = host { q[kSecAttrAccount as String] = host }
        return q
    }

    /// App side: replaces the stored cookies with these (hub host → Cookie header value).
    /// Hubs without a session cookie (signed out) are removed.
    static func replaceAll(with cookies: [HTTPCookie]) {
        var byHost: [String: [String]] = [:]
        var signedIn: Set<String> = []
        for c in cookies where cookieNames.contains(c.name) && isHubHost(c.domain) {
            if c.value.isEmpty || c.value.contains(";") { continue }
            if let expires = c.expiresDate, expires < Date() { continue }
            byHost[c.domain, default: []].append("\(c.name)=\(c.value)")
            if sessionNames.contains(c.name) { signedIn.insert(c.domain) }
        }
        guard let all = query(nil) else { return }
        // Remove every stored hub first: what isn't signed in any more must not stay readable.
        SecItemDelete(all as CFDictionary)
        for host in signedIn {
            guard let parts = byHost[host], var q = query(host) else { continue }
            let header = parts.sorted().joined(separator: "; ")
            if header.count > maxChars { continue }
            q[kSecValueData as String] = Data(header.utf8)
            q[kSecAttrAccessible as String] = kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly
            SecItemAdd(q as CFDictionary, nil)
        }
    }

    /// Extension side: the Cookie header for a hub, if the app stored one.
    static func cookieHeader(for host: String) -> String? {
        guard isHubHost(host), var q = query(host) else { return nil }
        q[kSecReturnData as String] = true
        q[kSecMatchLimit as String] = kSecMatchLimitOne
        var out: AnyObject?
        guard SecItemCopyMatching(q as CFDictionary, &out) == errSecSuccess, let data = out as? Data,
            let header = String(data: data, encoding: .utf8), !header.isEmpty
        else { return nil }
        return header
    }
}
