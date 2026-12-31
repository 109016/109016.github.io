import SwiftUI
import SceneKit
import UIKit

// MARK: - Scene view

struct StageView: UIViewRepresentable {
    @ObservedObject var stage: StageController

    func makeUIView(context: Context) -> SCNView {
        let view = SCNView(frame: .zero, options: nil)
        view.scene = stage.scene
        view.pointOfView = stage.stageSet.cameraNode
        view.isPlaying = true
        view.loops = true
        view.rendersContinuously = true
        view.preferredFramesPerSecond = 60
        view.antialiasingMode = .multisampling4X
        view.autoenablesDefaultLighting = false
        view.backgroundColor = .clear
        view.allowsCameraControl = stage.project.cameraMode == .free && !stage.project.cameraTrack
        view.defaultCameraController.interactionMode = .orbitTurntable
        view.defaultCameraController.inertiaEnabled = true
        view.defaultCameraController.minimumVerticalAngle = -80
        view.defaultCameraController.maximumVerticalAngle = 80
        stage.sceneView = view
        return view
    }

    func updateUIView(_ view: SCNView, context: Context) {
        if view.scene !== stage.scene { view.scene = stage.scene }
        if view.pointOfView !== stage.stageSet.cameraNode { view.pointOfView = stage.stageSet.cameraNode }
        let free = stage.project.cameraMode == .free && !stage.project.cameraTrack
        if view.allowsCameraControl != free {
            view.allowsCameraControl = free
        }
    }
}

// MARK: - Buttons

struct GlassCircleButton: View {
    let symbol: String
    var size: CGFloat = 38
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: symbol)
                .font(.system(size: size * 0.37, weight: .semibold))
                .foregroundStyle(Color.lumiInk)
                .frame(width: size, height: size)
                .background(Circle().fill(Color.white.opacity(0.88)))
                .overlay(Circle().stroke(Color.white.opacity(0.95), lineWidth: 1))
                .shadow(color: Color.black.opacity(0.10), radius: 8, x: 0, y: 3)
        }
        .buttonStyle(.plain)
    }
}

struct ChipButton: View {
    let title: String
    var icon: String? = nil
    let selected: Bool
    var tint: Color = .lumiViolet
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 5) {
                if let icon {
                    Image(systemName: icon).font(.system(size: 10.5, weight: .semibold))
                }
                Text(title).font(.lumi(12, .semibold))
            }
            .foregroundStyle(selected ? Color.white : Color.lumiInkSoft)
            .padding(.horizontal, 12)
            .padding(.vertical, 7)
            .background(Capsule().fill(selected ? tint : Color.white))
            .overlay(Capsule().stroke(selected ? Color.clear : Color.lumiLine, lineWidth: 1))
        }
        .buttonStyle(.plain)
    }
}

struct LumiButton: View {
    let title: String
    var icon: String? = nil
    var prominent: Bool = true
    var tint: Color = .lumiViolet
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 5) {
                if let icon {
                    Image(systemName: icon).font(.system(size: 11, weight: .bold))
                }
                Text(title).font(.lumi(12, .bold)).lineLimit(1)
            }
            .foregroundStyle(prominent ? Color.white : tint)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 10)
            .background(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .fill(prominent ? tint : Color.white)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 12, style: .continuous)
                    .stroke(prominent ? Color.clear : Color.lumiLine, lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }
}

// MARK: - Slider

struct LumiSlider: View {
    let title: String
    @Binding var value: Double
    let range: ClosedRange<Double>
    var tint: Color = .lumiViolet
    var valueText: String? = nil

    var body: some View {
        VStack(spacing: 0) {
            HStack(alignment: .firstTextBaseline) {
                Text(title)
                    .font(.lumi(11.5, .medium))
                    .foregroundStyle(Color.lumiInkSoft)
                Spacer()
                Text(valueText ?? String(format: "%.2f", value))
                    .font(.lumi(11, .semibold).monospacedDigit())
                    .foregroundStyle(Color.lumiMuted)
            }
            Slider(value: $value, in: range)
                .tint(tint)
                .controlSize(.small)
        }
    }
}

// MARK: - Small bits

struct Hairline: View {
    var color: Color = .lumiLine
    var body: some View {
        Rectangle().fill(color).frame(height: 1)
    }
}

struct ToastView: View {
    let text: String

    var body: some View {
        Text(text)
            .font(.lumi(12, .semibold))
            .foregroundStyle(.white)
            .multilineTextAlignment(.center)
            .padding(.horizontal, 14)
            .padding(.vertical, 9)
            .background(Capsule().fill(Color.lumiInk.opacity(0.9)))
            .shadow(color: .black.opacity(0.18), radius: 10, y: 4)
            .padding(.horizontal, 24)
    }
}

struct PanelTitle: View {
    let title: String

    var body: some View {
        Text(title)
            .font(.lumi(11, .bold))
            .foregroundStyle(Color.lumiMuted)
            .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: - Share sheet

struct ShareSheet: UIViewControllerRepresentable {
    let items: [Any]

    func makeUIViewController(context: Context) -> UIActivityViewController {
        UIActivityViewController(activityItems: items, applicationActivities: nil)
    }

    func updateUIViewController(_ uiViewController: UIActivityViewController, context: Context) {}
}
