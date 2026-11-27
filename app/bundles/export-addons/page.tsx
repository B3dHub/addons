import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Link from "next/link";
import Support from "@/components/support";
import OtherAddons from "@/components/other-addons";
import { Metadata } from "next";
import Affiliate from "@/components/affiliate";
import { Coupon, showCoupon } from "@/components/coupon";

export const metadata: Metadata = {
  title: "Export Addons - Blender Addon",
  description:
    "Export Addons bundle: get Blender to Unity, Blender to Unreal, and Blender to Godot together and export your models to Unity, Unreal, and Godot with one click.",
};

export default function BlendertoGameEnginePage() {
  return (
    <div className="flex flex-col justify-center mx-auto gap-5 max-w-208">
      <Card>
        <CardHeader>
          <CardTitle>Introduction</CardTitle>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Export Addons is a Blender add-on bundle that includes three of our
            popular add-ons: <span>Blender to Unity</span>,{" "}
            <span>Blender to Unreal</span>, and <span>Blender to Godot</span>.
            These add-ons allow you to export your Blender models to Unity,
            Unreal, and Godot engines with just one click. This bundle is
            perfect for game developers, architects, and 3D artists who want to
            streamline their export workflow. Get the Export Addons bundle today
            and start exporting your models to Unity, Unreal, and Godot engines
            with ease!
          </CardDescription>
        </CardContent>
        {showCoupon && <Coupon />}
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What will you get in the bundle?</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Addons</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-unity"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Unity
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-unreal"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Unreal
                  </Link>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">
                  <Link
                    href={
                      "https://superhivemarket.com/products/blender-to-godot"
                    }
                    target="_blank"
                    className="hover:underline"
                  >
                    Blender to Godot
                  </Link>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What each add-on does</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              <span className="font-medium text-foreground">
                Blender to Unity
              </span>{" "}
              — exports objects, collections, animations, colliders and LODs to
              Unity or disk, with a rename tool and automatic material and
              shader type creation.
            </li>
            <li>
              <span className="font-medium text-foreground">
                Blender to Unreal
              </span>{" "}
              — exports objects, collections, animations, collisions, sockets,
              LODs and edge decals, with vehicle rigging tools.
            </li>
            <li>
              <span className="font-medium text-foreground">
                Blender to Godot
              </span>{" "}
              — exports objects, collections, animations, collisions and Godot
              components such as NavMesh, Occluder, RigidBody and Vehicle.
            </li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Workflow</CardTitle>
          <CardDescription>How to use the bundle?</CardDescription>
        </CardHeader>
        <CardContent>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
            <li>
              Install each add-on from its downloaded zip under{" "}
              <span className="text-foreground">
                Edit &gt; Preferences &gt; Add-ons
              </span>
              .
            </li>
            <li>
              Press <span className="text-foreground">N</span> in the 3D
              Viewport and open the Unity, Unreal or Godot tab.
            </li>
            <li>
              Prepare colliders, LODs, sockets or Godot components with the
              per-engine tools.
            </li>
            <li>
              Select objects or collections, set a folder path and export to the
              engine or to disk.
            </li>
          </ol>
        </CardContent>
        <CardContent>
          <CardDescription>
            In Unity, drag <span>BUImporter_v3</span> into the open project and
            install <span>com.unity.nuget.newtonsoft-json</span> to import
            colliders and create shader types automatically.
          </CardDescription>
        </CardContent>
      </Card>

      <Support />
      <OtherAddons />
      <Affiliate />
    </div>
  );
}
