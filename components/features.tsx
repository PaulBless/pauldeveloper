import { Code2, Gauge, Zap, Box } from "lucide-react"

export function Features() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Feature 1 */}
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Code2 className="w-4 h-4" />
              <span>Git-connected Deploys</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">From localhost to https, in seconds.</h3>
            <p className="text-gray-600 mb-6">Deploy from Git or your CLI.</p>
            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <pre className="text-sm font-mono">
                <code>{`$ npx vercel deploy
> Deploying ~/my-app
> Build Complete
> Preview: https://my-app-abc.vercel.app`}</code>
              </pre>
            </div>
          </div>

          {/* Feature 2 */}
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Gauge className="w-4 h-4" />
              <span>Collaborate the production</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Every deploy for remarkable. Cloud.</h3>
            <p className="text-gray-600 mb-6">Share your team on real, production-grade UI, not just designs.</p>
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-sm font-medium">How about this instead?</p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <p className="text-sm font-medium">I like it. Does this work with the brand newest direction?</p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Zap className="w-4 h-4" />
              <span>Observability</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Route-aware observability.</h3>
            <p className="text-gray-600">Monitor and analyze the performance and traffic of your projects.</p>
          </div>

          {/* Feature 4 */}
          <div>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <Box className="w-4 h-4" />
              <span>Instant Rollbacks</span>
            </div>
            <h3 className="text-3xl font-bold mb-4">Go ahead, deploy on Friday.</h3>
            <p className="text-gray-600">Safely manage rollbacks with automated deployments and instant rollbacks.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
