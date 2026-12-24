import UIKit

/// The ghost on the launch picture, kept on screen while the app opens (DECISIONS.md 2026-12-24):
/// it lies over the shell and the hub's page, floats and blinks, and fades away when the page
/// says it has been drawn (HubLauncher.ready). It starts exactly where the launch picture has
/// the ghost (scripts/make-icons.ts), so the hand-over from iOS isn't visible.
final class LaunchCover: UIView {
    /// Whatever happens, the cover goes away after this long.
    private static let longestSeconds = 20.0
    /// "Connecting…" shows only when opening takes noticeably long.
    private static let textAfterSeconds = 2.0

    /// Zero size; its origin is the ghost's middle, unit (36, 37).
    private let holder = CALayer()
    private let body = CALayer()
    private let eyes = CALayer()
    private let shadow = CAShapeLayer()
    private let text = UILabel()
    private var timeout: DispatchWorkItem?
    private var leaving = false

    private static let paper = UIColor { $0.userInterfaceStyle == .dark ? rgb(0x111815) : rgb(0xf4f1e8) }
    private static let shade = UIColor { $0.userInterfaceStyle == .dark ? rgb(0x26302b) : rgb(0xe0dccf) }
    private static let muted = UIColor { $0.userInterfaceStyle == .dark ? rgb(0xa2ada6) : rgb(0x55625c) }

    private static func rgb(_ v: Int) -> UIColor {
        return UIColor(
            red: CGFloat((v >> 16) & 255) / 255, green: CGFloat((v >> 8) & 255) / 255,
            blue: CGFloat(v & 255) / 255, alpha: 1)
    }

    static func current(in window: UIWindow?) -> LaunchCover? {
        return window?.subviews.lazy.compactMap { $0 as? LaunchCover }.first { !$0.leaving }
    }

    /// Covers the window; `done` runs once nothing below can be seen.
    static func show(in window: UIWindow, animated: Bool, done: @escaping () -> Void = {}) {
        if let shown = current(in: window) {
            shown.restartTimeout()
            return done()
        }
        let cover = LaunchCover(frame: window.bounds)
        window.addSubview(cover)
        cover.restartTimeout()
        guard animated else { return done() }
        cover.alpha = 0
        UIView.animate(withDuration: 0.15, animations: { cover.alpha = 1 }, completion: { _ in done() })
    }

    override init(frame: CGRect) {
        super.init(frame: frame)
        autoresizingMask = [.flexibleWidth, .flexibleHeight]
        backgroundColor = Self.paper
        isAccessibilityElement = true
        accessibilityLabel = NSLocalizedString("app_connecting", comment: "")
        accessibilityViewIsModal = true
        drawGhost()
        text.text = NSLocalizedString("app_connecting", comment: "")
        text.font = .preferredFont(forTextStyle: .subheadline)
        text.textColor = Self.muted
        text.textAlignment = .center
        text.alpha = 0
        addSubview(text)
        UIView.animate(withDuration: 0.4, delay: Self.textAfterSeconds, animations: { self.text.alpha = 1 })
    }

    required init?(coder: NSCoder) {
        return nil
    }

    /// Fades out while the ghost grows a little; the page below is already drawn.
    func leave() {
        guard !leaving else { return }
        leaving = true
        timeout?.cancel()
        isUserInteractionEnabled = false
        accessibilityViewIsModal = false
        let still = UIAccessibility.isReduceMotionEnabled
        UIView.animate(
            withDuration: 0.35, delay: 0, options: .curveEaseInOut,
            animations: {
                self.alpha = 0
                if !still { self.transform = CGAffineTransform(scaleX: 1.12, y: 1.12) }
            }, completion: { _ in self.removeFromSuperview() })
    }

    /// Leaves after `seconds` unless the page reports earlier.
    func leave(after seconds: Double) {
        timeout?.cancel()
        let work = DispatchWorkItem { [weak self] in self?.leave() }
        timeout = work
        DispatchQueue.main.asyncAfter(deadline: .now() + seconds, execute: work)
    }

    private func restartTimeout() {
        leave(after: Self.longestSeconds)
    }

    // MARK: Drawing, in the 72-unit space of the icon (scripts/make-icons.ts)

    override func layoutSubviews() {
        super.layoutSubviews()
        // The launch picture is a square that fills the screen (scaleAspectFill).
        let side = max(bounds.width, bounds.height)
        let unit = side * 0.28 / 38
        let origin = CGPoint(x: bounds.midX, y: bounds.midY - side * 0.05)
        CATransaction.begin()
        CATransaction.setDisableActions(true)
        let scale = CATransform3DMakeScale(unit, unit, 1)
        holder.sublayerTransform = scale
        holder.position = origin
        shadow.fillColor = Self.shade.resolvedColor(with: traitCollection).cgColor
        CATransaction.commit()
        text.frame = CGRect(x: 24, y: origin.y + unit * 32, width: bounds.width - 48, height: 24)
        animateGhost()
    }

    override func traitCollectionDidChange(_ previous: UITraitCollection?) {
        super.traitCollectionDidChange(previous)
        setNeedsLayout()
    }

    private func drawGhost() {
        layer.addSublayer(holder)
        let detail = UIScreen.main.scale * 10  // shapes are drawn small and scaled up

        shadow.path = UIBezierPath(ovalIn: CGRect(x: -11, y: -2, width: 22, height: 4)).cgPath
        shadow.position = CGPoint(x: 0, y: 24)
        shadow.contentsScale = detail
        holder.addSublayer(shadow)

        let outline = UIBezierPath()
        outline.move(to: CGPoint(x: -16, y: 18))
        outline.addLine(to: CGPoint(x: -16, y: -3))
        outline.addArc(withCenter: CGPoint(x: 0, y: -3), radius: 16, startAngle: .pi, endAngle: 0, clockwise: true)
        for (x, y) in [(16, 18), (10.67, 14), (5.33, 18), (0, 14), (-5.33, 18), (-10.67, 14)] as [(Double, Double)] {
            outline.addLine(to: CGPoint(x: x, y: y))
        }
        outline.close()
        body.addSublayer(shape(outline, fill: 0xfffdf8, stroke: 0x1f4d3f, width: 1.6, detail))
        for x in [-10.0, 10.0] {
            body.addSublayer(shape(circle(x, 2, 2), fill: 0xe9b7a3, detail))
        }
        let mouth = UIBezierPath()
        mouth.move(to: CGPoint(x: -3.4, y: 3))
        mouth.addQuadCurve(to: CGPoint(x: 3.4, y: 3), controlPoint: CGPoint(x: 0, y: 5.8))
        body.addSublayer(shape(mouth, fill: nil, stroke: 0x17231f, width: 1.8, detail))
        // The picture strokes the eyes too (1 unit wide), hence 2.9.
        for x in [-6.0, 6.0] {
            eyes.addSublayer(shape(circle(x, 0, 2.9), fill: 0x17231f, detail))
        }
        eyes.position = CGPoint(x: 0, y: -3)
        body.addSublayer(eyes)
        holder.addSublayer(body)
    }

    private func circle(_ x: Double, _ y: Double, _ r: Double) -> UIBezierPath {
        return UIBezierPath(ovalIn: CGRect(x: x - r, y: y - r, width: 2 * r, height: 2 * r))
    }

    private func shape(_ path: UIBezierPath, fill: Int?, stroke: Int? = nil, width: CGFloat = 0, _ detail: CGFloat)
        -> CAShapeLayer
    {
        let s = CAShapeLayer()
        s.path = path.cgPath
        s.fillColor = fill.map { Self.rgb($0).cgColor }
        s.strokeColor = stroke.map { Self.rgb($0).cgColor }
        s.lineWidth = width
        s.lineJoin = .round
        s.lineCap = .round
        s.contentsScale = detail
        return s
    }

    private func animateGhost() {
        guard !UIAccessibility.isReduceMotionEnabled, body.animation(forKey: "float") == nil else { return }
        body.add(loop("transform.translation.y", [0, -1.1, 0], [0, 0.5, 1], 2.8), forKey: "float")
        shadow.add(loop("transform.scale.x", [1, 0.92, 1], [0, 0.5, 1], 2.8), forKey: "float")
        eyes.add(loop("transform.scale.y", [1, 1, 0.1, 1, 1], [0, 0.3, 0.32, 0.35, 1], 4), forKey: "blink")
    }

    private func loop(_ key: String, _ values: [Double], _ times: [NSNumber], _ seconds: Double) -> CAKeyframeAnimation {
        let a = CAKeyframeAnimation(keyPath: key)
        a.values = values
        a.keyTimes = times
        a.duration = seconds
        a.repeatCount = .infinity
        a.timingFunctions = values.dropFirst().map { _ in CAMediaTimingFunction(name: .easeInEaseOut) }
        return a
    }
}
