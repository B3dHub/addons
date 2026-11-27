import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Export Addons Documentation - Blender Addon",
  description: "Export Addons Documentation - Blender Addon",
};

export default function BlenderToGameEngineDocsPage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Installation</CardTitle>
          <CardDescription>How to install the bundle add-ons?</CardDescription>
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
              <span className="text-primary">Install Add-on</span>. Repeat for
              each add-on in the bundle.
            </li>
            <li>
              After installation each add-on shows up in the add-on list. Enable
              it by ticking the checkbox.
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
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>Where do I find the add-on panels?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Open the 3D Viewport and press{" "}
            <span className="text-primary">N</span> to reveal the sidebar. Each
            add-on adds its own tab: <span className="text-primary">Unity</span>
            , <span className="text-primary">Unreal</span> or{" "}
            <span className="text-primary">Godot</span>, with Tool, Collision or
            Collider, LOD, Export and Help panels.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blender to Unity</CardTitle>
          <CardDescription>
            Colliders, LODs and shader setup for Unity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Add auto or custom colliders with box, capsule, sphere and convex
            shapes, create and update LODs, then export objects or collections
            to Unity or disk. Rename objects in bulk with the rename tool.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            For automatic collider import and shader type creation, drag{" "}
            <code className="text-foreground">BUImporter_v3</code> into the open
            Unity project and install the{" "}
            <code className="text-foreground">
              com.unity.nuget.newtonsoft-json
            </code>{" "}
            package from the Package Manager.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/blender-to-unity/docs"
            >
              Full Blender to Unity documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blender to Unreal</CardTitle>
          <CardDescription>
            Collisions, sockets, LODs and rigging for Unreal.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Name collision meshes with the{" "}
            <code className="text-foreground">UBX_</code>,{" "}
            <code className="text-foreground">UCP_</code>,{" "}
            <code className="text-foreground">USP_</code> and{" "}
            <code className="text-foreground">UCX_</code> prefixes, and sockets
            with <code className="text-foreground">SOCKET_</code>. LODs, edge
            decals and vehicle rigging are handled in their own panels, then
            exported to Unreal or disk.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/blender-to-unreal/docs"
            >
              Full Blender to Unreal documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Blender to Godot</CardTitle>
          <CardDescription>
            Collisions and components for Godot.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Use collision suffixes such as{" "}
            <code className="text-foreground">-col</code> and{" "}
            <code className="text-foreground">-convcolonly</code>, plus
            component suffixes for NavMesh, Occluder, RigidBody and Vehicle
            setups. Animations with{" "}
            <code className="text-foreground">loop</code> or{" "}
            <code className="text-foreground">cycle</code> in the name are
            imported as looping animations. Export to Godot or disk from the
            Export panel.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/blender-to-godot/docs"
            >
              Full Blender to Godot documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exporting</CardTitle>
          <CardDescription>How to export from the bundle?</CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Select objects or collections in Blender, set the export folder path
            in the Export panel and choose export to engine or to disk. Each
            add-on reads its own naming conventions, so prepare colliders, LODs
            and components with the matching tab before exporting. Animation
            export is available in all three add-ons.
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
