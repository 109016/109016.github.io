import SwiftUI

struct TimelineView: View {
    @ObservedObject var stage: StageController

    @State private var isScrubbing = false
    @State private var resumeAfterScrub = false

    private let labelWidth: CGFloat = 42
    private let rightPad: CGFloat = 8
    private let rowCenters: [CGFloat] = [33, 53, 73]

    var body: some View {
        VStack(spacing: 5) {
            HStack(spacing: 8) {
                Text("时间轴")
                    .font(.lumi(11, .bold))
                    .foregroundStyle(Color.lumiInk)
                Text("帧 \(stage.currentFrame) / \(stage.project.duration)")
                    .font(.lumi(10, .medium).monospacedDigit())
                    .foregroundStyle(Color.lumiMuted)
                Spacer()
                if let audio = stage.audioName {
                    HStack(spacing: 3) {
                        Image(systemName: "music.note").font(.system(size: 9, weight: .bold))
                        Text(audio).lineLimit(1)
                    }
                    .font(.lumi(10, .medium))
                    .foregroundStyle(Color.lumiTeal)
                    .frame(maxWidth: 140, alignment: .trailing)
                }
                Button {
                    withAnimation(.spring(response: 0.32, dampingFraction: 0.86)) {
                        stage.timelineExpanded = false
                    }
                } label: {
                    Image(systemName: "chevron.down")
                        .font(.system(size: 9, weight: .bold))
                        .foregroundStyle(Color.lumiMuted)
                        .frame(width: 24, height: 22)
                        .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(Color.white))
                        .overlay(RoundedRectangle(cornerRadius: 7, style: .continuous).stroke(Color.lumiLine, lineWidth: 1))
                }
                .buttonStyle(.plain)
            }

            GeometryReader { geo in
                Canvas { context, size in
                    draw(context: &context, size: size)
                }
                .contentShape(Rectangle())
                .gesture(
                    DragGesture(minimumDistance: 0)
                        .onChanged { value in
                            if !isScrubbing {
                                isScrubbing = true
                                resumeAfterScrub = stage.isPlaying
                                if stage.isPlaying { stage.pause() }
                            }
                            scrub(x: value.location.x, width: geo.size.width)
                        }
                        .onEnded { value in
                            scrub(x: value.location.x, width: geo.size.width)
                            isScrubbing = false
                            if resumeAfterScrub {
                                stage.play()
                            }
                            resumeAfterScrub = false
                        }
                )
            }
            .frame(height: 86)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(Color.white)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .stroke(Color.lumiLine, lineWidth: 1)
            )
            .clipShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
        }
    }

    // MARK: Scrubbing

    private func scrub(x: CGFloat, width: CGFloat) {
        let plotW = max(1, width - labelWidth - rightPad)
        let ratio = Double(max(0, min(1, (x - labelWidth) / plotW)))
        let frame = Int((ratio * Double(stage.project.duration)).rounded())
        if frame != stage.currentFrame {
            stage.seek(to: frame)
        }
    }

    // MARK: Canvas

    private func draw(context: inout GraphicsContext, size: CGSize) {
        let duration = max(1, stage.project.duration)
        let plotX0 = labelWidth
        let plotW = max(1, size.width - labelWidth - rightPad)

        func x(of frame: Double) -> CGFloat {
            plotX0 + CGFloat(frame / Double(duration)) * plotW
        }

        // Ruler
        let majorStep = duration <= 180 ? 30 : (duration <= 420 ? 60 : 120)
        let minorStep = max(5, majorStep / 6)
        var f = 0
        while f <= duration {
            let px = x(of: Double(f))
            let isMajor = f % majorStep == 0
            var tick = Path()
            tick.move(to: CGPoint(x: px, y: isMajor ? 14 : 17))
            tick.addLine(to: CGPoint(x: px, y: 21))
            context.stroke(tick, with: .color(isMajor ? Color.lumiMuted.opacity(0.55) : Color.lumiLine), lineWidth: 1)
            if isMajor {
                let label = context.resolve(
                    Text("\(f)")
                        .font(.system(size: 8, weight: .medium, design: .rounded))
                        .foregroundColor(Color.lumiMuted)
                )
                context.draw(label, at: CGPoint(x: px, y: 8), anchor: .center)
            }
            f += minorStep
        }

        // Row labels and separators
        let labels = ["动作", "表情", "镜头"]
        for (i, label) in labels.enumerated() {
            let cy = rowCenters[i]
            let text = context.resolve(
                Text(label)
                    .font(.system(size: 9, weight: .semibold, design: .rounded))
                    .foregroundColor(Color.lumiMuted)
            )
            context.draw(text, at: CGPoint(x: 9, y: cy), anchor: .leading)
            var sep = Path()
            sep.move(to: CGPoint(x: plotX0, y: cy + 9.5))
            sep.addLine(to: CGPoint(x: size.width - 4, y: cy + 9.5))
            context.stroke(sep, with: .color(Color.lumiLine.opacity(0.55)), lineWidth: 0.7)
        }

        // Motion keys: all keys dim, selected bone's keys highlighted in amber
        let allFrames = stage.boneFrameMarkers
        if !allFrames.isEmpty {
            let strideN = max(1, allFrames.count / 70)
            for (idx, frame) in allFrames.enumerated() where idx % strideN == 0 {
                let p = CGPoint(x: x(of: Double(frame)), y: rowCenters[0])
                context.fill(diamondPath(p, 2.0), with: .color(Color.lumiViolet.opacity(0.32)))
            }
        }
        for frame in stage.boneKeyFrames(for: stage.selectedBone) {
            let p = CGPoint(x: x(of: Double(frame)), y: rowCenters[0])
            context.fill(diamondPath(p, 3.7), with: .color(Color(hex: 0xE8971F)))
            context.stroke(diamondPath(p, 3.7), with: .color(Color.white), lineWidth: 0.8)
        }

        // Morph keys
        for frame in stage.morphFrameMarkers {
            let p = CGPoint(x: x(of: Double(frame)), y: rowCenters[1])
            context.fill(diamondPath(p, 3.0), with: .color(Color.lumiRose.opacity(0.9)))
        }

        // Camera keys
        let camFrames = stage.cameraFrameMarkers.sorted()
        if stage.project.cameraTrack && camFrames.count >= 2, let first = camFrames.first, let last = camFrames.last {
            var bar = Path()
            bar.move(to: CGPoint(x: x(of: Double(first)), y: rowCenters[2]))
            bar.addLine(to: CGPoint(x: x(of: Double(last)), y: rowCenters[2]))
            context.stroke(bar, with: .color(Color(hex: 0x3C6CF0).opacity(0.35)), lineWidth: 2)
        }
        for frame in camFrames {
            let p = CGPoint(x: x(of: Double(frame)), y: rowCenters[2])
            context.fill(diamondPath(p, 3.4), with: .color(Color(hex: 0x3C6CF0).opacity(stage.project.cameraTrack ? 1 : 0.35)))
        }

        // Audio strip along the bottom edge
        if stage.audioName != nil {
            let w = x(of: Double(duration)) - plotX0
            let rect = CGRect(x: plotX0, y: size.height - 6, width: max(0, w), height: 2.5)
            context.fill(Path(roundedRect: rect, cornerRadius: 1.25), with: .color(Color.lumiTeal.opacity(0.65)))
        }

        // Playhead
        let px = x(of: Double(stage.currentFrame))
        var line = Path()
        line.move(to: CGPoint(x: px, y: 17))
        line.addLine(to: CGPoint(x: px, y: size.height - 3))
        context.stroke(line, with: .color(Color.lumiViolet), style: StrokeStyle(lineWidth: 1.6, lineCap: .round))
        context.fill(Path(ellipseIn: CGRect(x: px - 3.6, y: 12.4, width: 7.2, height: 7.2)), with: .color(Color.lumiViolet))
    }

    private func diamondPath(_ c: CGPoint, _ r: CGFloat) -> Path {
        var p = Path()
        p.move(to: CGPoint(x: c.x, y: c.y - r))
        p.addLine(to: CGPoint(x: c.x + r, y: c.y))
        p.addLine(to: CGPoint(x: c.x, y: c.y + r))
        p.addLine(to: CGPoint(x: c.x - r, y: c.y))
        p.closeSubpath()
        return p
    }
}
