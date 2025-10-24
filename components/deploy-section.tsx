import { Button } from "@/components/ui/button"

export function DeploySection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Deploy once, deliver everywhere.</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            When you push code to Vercel, we make it instantly available across the globe.
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-16">
          <Button size="lg" className="bg-black text-white hover:bg-gray-800">
            More about Infrastructure
          </Button>
          <Button size="lg" variant="outline">
            Learn about Enterprise
          </Button>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between mb-8">
            <span className="text-sm text-gray-600">Draft 1</span>
            <div className="flex gap-4 text-sm">
              <span className="text-gray-600">Get the changes</span>
              <span className="font-semibold">Deploy</span>
            </div>
          </div>
          <div className="h-32 bg-white rounded border border-gray-200 flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 bg-gray-100 rounded" />
              <p className="text-sm text-gray-600">Deployment visualization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
