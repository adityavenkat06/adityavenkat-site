export default function Home() {
  return (
    <main className="min-h-screen p-8 bg-black text-white">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold mb-4">
          Aditya Venkat
        </h1>

        <p className="text-xl text-gray-400 mb-6">
          Senior DevOps Engineer | Kubernetes | AWS | CI/CD
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">What I Do</h2>
          <p className="text-gray-300">
            I help teams build reliable cloud infrastructure, automate deployments,
            and operate scalable Kubernetes platforms.
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Services</h2>
          <ul className="list-disc ml-6 text-gray-300">
            <li>Kubernetes platform setup</li>
            <li>CI/CD pipeline automation</li>
            <li>Terraform infrastructure</li>
            <li>Cloud architecture</li>
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-semibold mb-2">Projects</h2>
          <ul className="list-disc ml-6 text-gray-300">
            <li>Production Kubernetes platform</li>
            <li>Helm-based deployments</li>
            <li>Infrastructure automation</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-2">Contact</h2>
          <p className="text-gray-300">
            Available for DevOps consulting and freelance projects.
          </p>
        </section>

      </div>
    </main>
  );
}