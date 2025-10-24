import { Button } from "@/components/ui/button"
export function SocialProof() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <div className="space-y-6">
              <div>
                <span className="font-semibold text-lg">runway</span>
                <span className="text-gray-600"> build times went from 7m to 40s.</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center">
                  <span className="text-xs font-semibold">LA</span>
                </div>
                <span className="font-semibold">Leonardo.AI</span>
                <span className="text-gray-600"> saw a 95% reduction in page load times.</span>
              </div>
              <div>
                <span className="font-semibold">zapier</span>
                <span className="text-gray-600"> saw 24x faster builds.</span>
              </div>
            </div>

            <div className="flex gap-3 mt-8 text-sm">
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-gray-300">
                AI Apps
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-gray-300">
                Web Apps
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-gray-300">
                Ecommerce
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-gray-300">
                Marketing
              </button>
              <button className="px-4 py-2 bg-white border border-gray-200 rounded-full hover:border-gray-300">
                Platforms
              </button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200">
            <p className="text-gray-700 mb-4">
              Get started using our pre-built templates, tools, proven best practices, and an infrastructure that's
              always globally available.
            </p>
            <Button className="bg-black text-white hover:bg-gray-800 w-full">Deploy AI Apps in seconds →</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
