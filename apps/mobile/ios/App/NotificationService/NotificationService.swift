import Foundation
import UserNotifications

/// Runs when a planner notice arrives (the relay marks them mutable-content): asks the hub to
/// prepare the briefing, as the web app's service worker does, so the answer is ready when the
/// notice is tapped (docs/public/SECURITY.md, "Notification service extension"). The notice is
/// always shown unchanged, also when the request fails or time runs out.
final class NotificationService: UNNotificationServiceExtension {
    private static let briefings = ["daily": "day", "week": "week", "evening": "evening"]
    private var deliver: (() -> Void)?

    override func didReceive(
        _ request: UNNotificationRequest, withContentHandler contentHandler: @escaping (UNNotificationContent) -> Void
    ) {
        let content = request.content
        var delivered = false
        let lock = NSLock()
        deliver = {
            lock.lock()
            defer { lock.unlock() }
            if delivered { return }
            delivered = true
            contentHandler(content)
        }
        let info = content.userInfo
        guard let kind = info["k"] as? String, let briefing = Self.briefings[kind],
            let host = info["h"] as? String, HubSessionShare.isHubHost(host),
            let cookie = HubSessionShare.cookieHeader(for: host),
            let url = URL(string: "https://\(host)/api/briefings/prepare")
        else {
            deliver?()
            return
        }
        var req = URLRequest(url: url, timeoutInterval: 20)
        req.httpMethod = "POST"
        req.httpShouldHandleCookies = false
        req.setValue(cookie, forHTTPHeaderField: "Cookie")
        req.setValue("https://\(host)", forHTTPHeaderField: "Origin")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try? JSONSerialization.data(withJSONObject: ["kind": briefing])
        let config = URLSessionConfiguration.ephemeral
        config.httpCookieStorage = nil
        config.urlCache = nil
        let finish = deliver
        let session = URLSession(configuration: config, delegate: NoRedirects(), delegateQueue: nil)
        session.dataTask(with: req) { _, _, _ in
            session.finishTasksAndInvalidate()
            finish?()
        }.resume()
    }

    override func serviceExtensionTimeWillExpire() {
        deliver?()
    }
}

/// The cookies go to the hub only: a redirect is not followed (it would carry the header along).
private final class NoRedirects: NSObject, URLSessionTaskDelegate {
    func urlSession(
        _ session: URLSession, task: URLSessionTask, willPerformHTTPRedirection response: HTTPURLResponse,
        newRequest request: URLRequest, completionHandler: @escaping (URLRequest?) -> Void
    ) {
        completionHandler(nil)
    }
}
