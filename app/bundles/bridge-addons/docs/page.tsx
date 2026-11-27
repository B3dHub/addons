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
  title: "Bridge Addons Documentation - Blender Addon",
  description: "Bridge Addons Documentation - Blender Addon",
};

export default function AssetLibraryBridgesDocsPage() {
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
        <CardContent>
          <CardDescription>
            None of the add-ons download asset files from the internet. Download
            your assets through their desktop apps first, then point each add-on
            at its local library folder.
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fab Bridge</CardTitle>
          <CardDescription>
            Fab assets downloaded through the Epic Games Launcher.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Download assets through the{" "}
            <Link
              className="text-foreground underline"
              href="https://store.epicgames.com/en-US/download"
              target="_blank"
            >
              Epic Games Launcher
            </Link>
            . They are saved in{" "}
            <code className="text-foreground">
              C:\ProgramData\Epic\EpicGamesLauncher\VaultCache\FabLibrary
            </code>
            . Add this path under the{" "}
            <span className="text-primary">Library</span> tab of the add-on
            preferences, then open the{" "}
            <span className="text-primary">Fab Bridge</span> tab in the 3D
            Viewport sidebar.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Filter by category and subcategory or search by name. Import 3D
            assets, plants, materials and decals; enable LOD import and create
            geometry-node LOD groups from the asset options menu. Materials and
            brushes are also available in the Shader Editor and Texture Paint
            mode.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/fab-bridge/docs"
            >
              Full Fab Bridge documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Megascans Bridge</CardTitle>
          <CardDescription>
            Quixel Megascans assets downloaded through Quixel Bridge.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Download assets with{" "}
            <Link
              className="text-foreground underline"
              href="https://d2shgxa8i058x8.cloudfront.net/bridge/win/Bridge.exe"
              target="_blank"
            >
              Quixel Bridge
            </Link>
            . They are saved in{" "}
            <code className="text-foreground">
              /Documents/Megascans Library/Downloaded/
            </code>
            . Add this path under the{" "}
            <span className="text-primary">Library</span> tab of the add-on
            preferences, then open the{" "}
            <span className="text-primary">M-Bridge</span> tab in the 3D
            Viewport sidebar.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Browse and search the thumbnail grid, then import 3D assets, plants
            and surfaces with automatic PBR materials. LOD levels can be
            imported and grouped with geometry nodes, and surfaces are available
            as materials or shader node groups in the Shader Editor.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/megascans-bridge/docs"
            >
              Full Megascans Bridge documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cargo Bridge</CardTitle>
          <CardDescription>
            KitBash3D Cargo assets downloaded through the Cargo desktop app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <CardDescription>
            Download kits through the{" "}
            <Link
              className="text-foreground underline"
              href="https://kitbash3d.com/pages/cargo"
              target="_blank"
            >
              Cargo desktop app
            </Link>
            . Kits are stored in{" "}
            <code className="text-foreground">%APPDATA%\kitbash3d\kits</code> on
            Windows, with the equivalent application data folder on macOS and
            Linux. Add the <code className="text-foreground">kitbash3d</code> or{" "}
            <code className="text-foreground">kits</code> folder under the{" "}
            <span className="text-primary">Library</span> tab, then open the{" "}
            <span className="text-primary">C-Bridge</span> tab in the 3D
            Viewport sidebar.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            Filter by kit, search by name and import models, materials, textures
            and HDRIs. Models are imported with Blender&apos;s USD importer and
            Cargo materials are rebuilt as Principled BSDF node trees. Materials
            and textures are also available in the Shader Editor, HDRIs in the
            World shader editor. The official Cargo Connector is not required.
          </CardDescription>
        </CardContent>
        <CardContent>
          <CardDescription>
            <Link
              className="text-primary hover:underline"
              href="/cargo-bridge/docs"
            >
              Full Cargo Bridge documentation
            </Link>
          </CardDescription>
        </CardContent>
      </Card>
    </div>
  );
}
