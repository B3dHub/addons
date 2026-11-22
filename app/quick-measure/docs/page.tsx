import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Measure Documentation - Blender Addon",
  description: "Quick Measure Documentation - Blender Addon",
};

export default function QuickMeasureDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install Quick Measure?</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Go to <span className="text-primary">Edit &gt; Preferences</span>{" "}
              then to the <span className="text-primary">Add-ons</span> tab.
              Click <span className="text-primary">Install</span>.
            </li>
            <li>
              Choose the downloaded zip and click{" "}
              <span className="text-primary">Install Add-on</span>.
            </li>
            <li>
              After the installation is complete it will show up in the add-on
              list. Enable the add-on by ticking the checkbox.
            </li>
            <li>
              On Blender <span className="text-primary">4.2 or newer</span>, you
              can also install by dragging and dropping the downloaded zip onto
              the Blender window.
            </li>
          </ol>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workflow</CardTitle>
          <CardDescription>How to use Quick Measure?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">ALT</span> and drag with the
            left mouse button to make a quick measurement without saving. The
            distance is drawn as a dotted line with a label at the midpoint, in
            Object Mode and Edit Mode (right mouse button in Edit Mode).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">SHIFT + ALT</span> while
            dragging to save the measurement. Saved measurements become
            persistent viewport handles that stay visible and editable when you
            switch workspace, editor or area, and are listed in the{" "}
            <span className="text-primary">Measurements</span> panel (N-Panel
            &gt; Q-Measure tab).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Use click-click instead of click-drag for multiple measurements:
            each additional click starts a new measurement from the previous
            endpoint. Hold <span className="text-primary">CTRL</span> to enable
            snapping to vertices, edges and faces.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">SHIFT</span> and click-drag to
            measure wall thickness by snapping an endpoint to the opposite
            surface. While editing a saved measurement, hold{" "}
            <span className="text-primary">SHIFT</span> while dragging an
            endpoint for the same result.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Drag the midpoint handle of a distance measurement to turn it into
            an angle (protractor).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            While dragging a saved measurement&apos;s endpoint handle, hold{" "}
            <span className="text-primary">CTRL</span> to snap, press{" "}
            <span className="text-primary">X</span>,{" "}
            <span className="text-primary">Y</span> or{" "}
            <span className="text-primary">Z</span> to lock it to that axis, or
            press <span className="text-primary">ESC</span> / right-click to
            cancel. Hold <span className="text-primary">ALT</span> while
            grabbing a shared endpoint to move only that measurement.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Remove the selected measurement with{" "}
            <span className="text-primary">ALT + X</span>, remove all
            measurements with{" "}
            <span className="text-primary">ALT + CTRL + X</span>, toggle their
            display with <span className="text-primary">ALT + SHIFT + X</span>,
            and copy a value to the clipboard with{" "}
            <span className="text-primary">ALT + C</span>.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Measurements Panel</CardTitle>
          <CardDescription>How to manage saved measurements?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            The <span className="text-primary">Measurements</span> panel lists
            every saved measurement with its distance as the label. Select
            entries to inspect them, and use the remove operator (or{" "}
            <span className="text-primary">ALT + X</span>) to delete the
            selected one, or{" "}
            <span className="text-primary">ALT + CTRL + X</span> to remove all
            of them.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The <span className="text-primary">Hotkeys</span> panel mirrors the
            current keymap, grouped as Measure, Save and Edit, and reflects your
            active mode (Object or Edit Mode) and any custom keymap changes.
            Only modified (<span className="text-primary">ALT</span>-based)
            shortcuts are bound, so Blender&apos;s native{" "}
            <span className="text-primary">X</span>,{" "}
            <span className="text-primary">Delete</span>,{" "}
            <span className="text-primary">Backspace</span> and{" "}
            <span className="text-primary">CTRL + C</span> keep working. In Edit
            Mode the mouse buttons are swapped so the add-on does not conflict
            with selection tools.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>How to configure the add-on?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Enable <span className="text-primary">Override</span> to customize
            the display: active line color, line color, text size, and the unit
            system (Metric or Imperial) with a fixed length unit (meters,
            centimeters, feet, inches and more) instead of the scene defaults.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
