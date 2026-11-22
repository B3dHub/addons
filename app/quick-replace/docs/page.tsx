import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quick Replace Documentation - Blender Addon",
  description: "Quick Replace Documentation - Blender Addon",
};

export default function QuickReplaceDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install Quick Replace?</CardDescription>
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
          <CardDescription>How to use Quick Replace?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Create a category in the{" "}
            <span className="text-primary">Categories</span> panel (N-Panel &gt;
            Q-Replace tab, Object Mode) and add replacement objects to its list.
            Use the <span className="text-primary">Add</span> menu to pick
            meshes one by one, hold <span className="text-primary">Shift</span>{" "}
            on Add to fill it from the current selection, or use the load button
            to add the whole selection. Category and object names are kept
            unique automatically.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Select the objects to replace. Only mesh objects are replaced;
            objects that are part of the category list are skipped.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Loop through the object list with{" "}
            <span className="text-primary">SHIFT + SCROLL</span> from the top,
            or <span className="text-primary">CTRL + SCROLL</span> from the
            active object. The replacement is live while scrolling; release the
            modifier key to finish.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Switch the active category with{" "}
            <span className="text-primary">SHIFT + CTRL + SCROLL</span> and
            rotate the selected objects in 90 degree steps on the Z axis with{" "}
            <span className="text-primary">ALT + [</span> and{" "}
            <span className="text-primary">ALT + ]</span>.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            With <span className="text-primary">Single User Copy</span> enabled,
            replaced objects get their own mesh copy on finish so edits stay
            isolated; disable it to keep the meshes shared.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            The full keymap is listed in the{" "}
            <span className="text-primary">Hotkeys</span> panel and can be
            edited in{" "}
            <span className="text-primary">
              Edit &gt; Preferences &gt; Add-ons &gt; Quick Replace
            </span>
            .
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
