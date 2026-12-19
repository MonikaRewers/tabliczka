import SwiftUI
import Capacitor

public struct CapacitorView: UIViewControllerRepresentable {
    public func makeUIViewController(context: Context) -> CAPBridgeViewController {
        StalyRozmiarViewController()
    }

    public func updateUIViewController(_ vc: CAPBridgeViewController, context: Context) {}
}

/// Aplikacja zawsze w rozmiarze ekranu: wyłączone powiększanie szczypaniem i podwójnym stuknięciem.
class StalyRozmiarViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        zablokujPowiekszanie()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        zablokujPowiekszanie()
    }

    private func zablokujPowiekszanie() {
        guard let scroll = webView?.scrollView else { return }
        scroll.minimumZoomScale = 1
        scroll.maximumZoomScale = 1
        scroll.bouncesZoom = false
        scroll.pinchGestureRecognizer?.isEnabled = false
        if scroll.zoomScale != 1 { scroll.setZoomScale(1, animated: false) }
    }
}
