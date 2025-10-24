import { Button } from "@/components/ui/button"

export function SecuritySection() {
  return (
    <section className="py-24 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl font-bold mb-4">Compute for AI.</h2>
            <p className="text-gray-600 mb-6">Designed and optimized for backend workloads.</p>
            <Button variant="outline">More about Fleet</Button>
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-4">Secure by default.</h2>
            <p className="text-gray-600 mb-6">Protect your workloads from DDoS and Bots.</p>
            <Button variant="outline">Explore Security</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
