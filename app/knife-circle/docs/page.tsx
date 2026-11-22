import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Knife Circle Documentation - Blender Addon",
  description: "Knife Circle Documentation - Blender Addon",
};

export default function KnifeCircleDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install Knife Circle?</CardDescription>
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
          <CardDescription>How to use Knife Circle?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Select</span> one or more mesh
            objects.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Activate</span> the Knife Circle tool
            from the toolbar. It works in both Object Mode and Edit Mode. In
            Edit Mode it lives under the{" "}
            <span className="text-primary">Knife</span> tool group - open the
            Knife tool group and pick{" "}
            <span className="text-primary">Knife Circle</span>.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Click</span> to place the shape
            center (it snaps to the surface under the cursor), then{" "}
            <span className="text-primary">move</span> the mouse to adjust the
            radius. The shape is drawn on a plane determined by the current{" "}
            <span className="text-primary">Orientation</span> &ndash;
            view-aligned by default, or a fixed global axis / surface normal.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Confirm</span> with Left Click or{" "}
            <span className="text-primary">Cancel</span> with Right Click/ESC.
            The shape is cut into all selected meshes, and the helper mesh is
            removed automatically.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Orientation</CardTitle>
          <CardDescription>
            How to cut on a view plane or a fixed axis?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">O</span> to cycle the
            projection plane: <span className="text-primary">View</span>{" "}
            (screen-aligned), <span className="text-primary">Normal</span> (the
            surface the center was placed on) and the global{" "}
            <span className="text-primary">X</span>,{" "}
            <span className="text-primary">Y</span> and{" "}
            <span className="text-primary">Z</span> axes.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The fixed planes are cut{" "}
            <span className="text-primary">parallel to their normal</span>, so
            the result is a true circle regardless of the viewport angle -
            useful for clean cylindrical cuts. View orientation follows the
            current viewport projection instead.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The current orientation is shown in the header text while the tool
            is running.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Star &amp; Rotation</CardTitle>
          <CardDescription>
            How to create stars and rotate the shape?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">P</span> to toggle{" "}
            <span className="text-primary">Star</span> mode, then hold{" "}
            <span className="text-primary">I</span> and move the mouse to set
            the inner radius. Star shapes start at 5 segments.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">R</span> and move the mouse to
            rotate the shape around its center before confirming. Hold{" "}
            <span className="text-primary">Shift</span> for fine rotation or{" "}
            <span className="text-primary">Ctrl</span> to snap to Blender&apos;s
            angle increments.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Shapes &amp; Segments</CardTitle>
          <CardDescription>
            How to switch between circle, square and triangle?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            <span className="text-primary">Scroll</span> the mouse wheel to
            increase or decrease the number of segments (3-256). The header
            shows the current value.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">C</span> for a circle (32
            segments), <span className="text-primary">S</span> for a square (4
            segments) and <span className="text-primary">T</span> for a triangle
            (3 segments).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">F</span> to toggle between{" "}
            <span className="text-primary">Fixed</span> mode (uniform radius
            from the center) and <span className="text-primary">Freeform</span>{" "}
            mode (independent X and Y radii for elliptical shapes).
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">V</span> first if you want to
            type an exact segment count instead of a radius.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Precision Input</CardTitle>
          <CardDescription>How to type an exact radius?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Type a number with the keyboard (top row or numpad,{" "}
            <span className="text-primary">.</span> for decimals) to enter an
            exact radius. The value appears in the header.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">Backspace</span> to delete the
            last character and <span className="text-primary">Enter</span> to
            confirm the typed radius.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Hold <span className="text-primary">Shift</span> while moving the
            mouse for 10x finer radius adjustment, or{" "}
            <span className="text-primary">Ctrl</span> to snap the radius to 0.1
            (0.01 with Shift); rotation snaps to Blender&apos;s angle
            increments.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cut Through</CardTitle>
          <CardDescription>How to cut through the entire mesh?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Press <span className="text-primary">X</span> to toggle{" "}
            <span className="text-primary">Cut Through</span>. When enabled, the
            cut sweeps through all faces of the mesh instead of only the visible
            side.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            With a fixed orientation, the near-only mode stops the sweep at the
            first surface, while through mode cuts a clean prism across the
            whole mesh.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The circle outline color indicates the state: it uses the
            theme&apos;s Z axis color normally and switches to the X axis color
            when Cut Through is active.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Remembered Defaults</CardTitle>
          <CardDescription>
            How to set the starting radius and segment count?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            The last radius and segment count are saved in the add-on
            preferences and reused the next time you start the tool, so you can
            keep working with the same settings between sessions.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
