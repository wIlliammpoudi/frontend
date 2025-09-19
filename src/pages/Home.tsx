import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ModeToggle } from "@/components/mode-toggle";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div>
                <img
                  src="/ColabnoteIcon.png"
                  alt="ColabNote Icon"
                  className="h-35 w-35 mx-auto mb-4"
                />
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Welcome to ColabNote
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  The collaborative note-taking app that brings your ideas to
                  life.
                </p>
              </div>
              <div className="space-x-4">
                <Link to="/register">
                  <Button>
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary">
                    Login
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Everything you need to collaborate
                </h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  ColabNote was created by willy de Paris
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1">
                <h3 className="text-xl font-bold">Real-time Collaboration</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Work together on the same note at the same time. See changes
                  as they happen.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-xl font-bold">Rich Text Editing</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Format your notes with a powerful and intuitive rich text
                  editor.
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-xl font-bold">Organize with Tags</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Keep your notes organized and easy to find with our flexible
                  tagging system.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex items-center justify-center w-full h-24 border-t">
        <p className="text-gray-500 dark:text-gray-400">
          © 2025 ColabNote. All rights reserved by Willy de Paris.
        </p>
      </footer>
    </div>
  );
}