import React from "react";

export default function AcademicPortfolio() {
  const publications = [
    {
      year: 2024,
      title: "Comparative Economic Analysis of the Production of Different Rapeseed Varieties in Dang District, Nepal",
      authors: "S. Gyawali*, S. Shrestha, D. Regmi and A. Subedi",
      journal: "Sri Lankan Journal of Agriculture and Ecosystems",
      link: "#"
    },
    {
      year: 2024,
      title: "Efficacy of Different Priming Methods on Germination and Growth of French Bean (Phaseolus vulgaris L.) Under Field Conditions in Mugu, Nepal",
      authors: "Saroj Shrestha*, Saurav Gyawali, Dinesh Regmi, Supriya Chaulagain",
      journal: "International Journal of Applied Sciences and Biotechnology",
      link: "#"
    }
  ];

  const experiences = [
    {
      role: "Agricultural Technologist",
      org: "Bhintuna Agro Pvt. Ltd.",
      location: "Kapilvastu, Nepal",
      period: "15 Feb 2023 – 20 Apr 2025",
      bullets: [
        "Daily operations of farm",
        "Field survey and data collection",
        "Preparing reports and assessments",
        "Coordinating with local cooperatives"
      ]
    },
    {
      role: "Agriculture Intern",
      org: "Prime Minister Agriculture Modernization Project",
      location: "Birendranagar, Surkhet, Nepal",
      period: "01 Jan 2022 – 07 Jul 2022",
      bullets: [
        "Biological research on maize",
        "Agriculture extension services to farmers"
      ]
    }
  ];

  return (
    <div className="min-h-screen antialiased">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-600 to-emerald-500 flex items-center justify-center text-white font-bold text-lg">DR</div>
            <div>
              <div className="text-lg font-semibold">Dinesh Regmi</div>
              <div className="text-sm text-gray-500">Agricultural Scientist • Researcher</div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
            <a href="#about" className="hover:text-emerald-600">About</a>
            <a href="#research" className="hover:text-emerald-600">Research</a>
            <a href="#publications" className="hover:text-emerald-600">Publications</a>
            <a href="#projects" className="hover:text-emerald-600">Projects</a>
            <a href="#contact" className="hover:text-emerald-600">Contact</a>
            <a href="#cv" className="px-3 py-2 bg-emerald-600 text-white rounded-lg">Download CV</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h1 className="text-4xl font-extrabold">Dinesh Regmi</h1>
            <p className="mt-2 text-gray-600 text-lg">Agricultural Science graduate focused on sustainable farming, resource management, and research for food security. Seeking scholarships and collaborative research opportunities.</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contact" className="inline-block px-5 py-3 bg-emerald-600 text-white rounded-lg">Contact</a>
              <a href="#publications" className="inline-block px-5 py-3 border rounded-lg">View Publications</a>
              <a href="#cv" className="inline-block px-5 py-3 border rounded-lg">Download CV</a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div><strong>Location:</strong> Birendranagar, Surkhet, Nepal</div>
              <div><strong>Email:</strong> <a href="mailto:dineshregmi9991@gmail.com" className="underline">dineshregmi9991@gmail.com</a></div>
              <div><strong>Phone:</strong> (+977) 9861352264</div>
              <div><strong>LinkedIn:</strong> <span className="text-gray-500">Academic (placeholder)</span></div>
            </div>
          </div>

          <aside className="bg-white p-6 rounded-2xl shadow flex flex-col items-center">
            <div className="w-40 h-40 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">Photo</div>
            <div className="mt-4 text-center">
              <div className="font-semibold">Dinesh Regmi</div>
              <div className="text-sm text-gray-500">B.Sc. Agriculture — Agriculture and Forestry University</div>
            </div>
            <a href="#cv" className="mt-4 px-4 py-2 border rounded-lg text-sm">Download CV (PDF)</a>
          </aside>
        </section>

        <section id="about" className="mt-12 bg-white p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-semibold">About me</h2>
          <p className="mt-4 text-gray-600">An energetic, dynamic, and ambitious agricultural graduate with hands-on experience in sustainable farming practices, resource management, and rural agricultural systems. Skilled at field data collection, lab techniques, and working in multicultural project teams. Thesis focused on nitrogen application timing and yield in spring maize in Surkhet, Nepal.</p>

          <div className="mt-6 grid sm:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold">Education</h3>
              <ul className="mt-2 text-sm text-gray-600 space-y-2">
                <li><strong>Bachelor in Agricultural Science</strong> — Agriculture and Forestry University (2017–2022). Final grade: 3.41. Thesis: "Response of Split doses of Nitrogen Application at Different Times on Growth and Yield of Spring Maize in Surkhet, Nepal"</li>
                <li><strong>Intermediate in Science</strong> — Kathmandu BernHardt Higher Secondary School (2014–2016)</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">Skills</h3>
              <div className="mt-2 text-sm text-gray-600">
                <p className="font-medium">Lab skills</p>
                <p>Plant tissue sampling, soil sampling and testing, handling microscopes and pH meters, fruit quality testing, experimental fieldtrial management.</p>

                <p className="mt-3 font-medium">Digital skills</p>
                <p>ArcGIS, SPSS, Microsoft Office (Word, Excel, PowerPoint), Python, R.</p>

                <p className="mt-3 font-medium">Languages</p>
                <p>Nepali (native), English (fluent).</p>
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold">Research & Thesis</h3>
            <p className="mt-3 text-gray-600">Thesis: Response of Split doses of Nitrogen Application at Different Times on Growth and Yield of Spring Maize in Surkhet, Nepal. Conducted field experiments, collected growth and yield data, and analyzed results to recommend optimized nitrogen scheduling for improved maize yield.</p>

            <h4 className="mt-4 font-semibold">Selected project highlights</h4>
            <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>Comparative economic analysis of rapeseed varieties in Dang District (publication)</li>
              <li>Field trials on priming methods for French bean germination in Mugu</li>
              <li>On-farm extension during internship with Prime Minister Agriculture Modernization Project</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold">Work Experience</h3>
            {experiences.map((e, i) => (
              <div key={i} className="mt-4">
                <div className="font-semibold">{e.role} — {e.org}</div>
                <div className="text-sm text-gray-500">{e.location} • {e.period}</div>
                <ul className="mt-2 text-sm text-gray-600 list-disc list-inside">
                  {e.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="publications" className="mt-12 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-xl font-semibold">Publications</h3>
          <div className="mt-4 grid gap-4">
            {publications.map((p, i) => (
              <div key={i} className="p-4 border rounded-lg">
                <div className="text-sm text-gray-500">{p.year} • {p.journal}</div>
                <div className="font-semibold mt-1">{p.title}</div>
                <div className="text-sm text-gray-600 mt-1">{p.authors}</div>
                <a href={p.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm underline text-emerald-600">View DOI / Link</a>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold">Selected Projects</h3>
            <ul className="mt-4 list-disc list-inside text-sm text-gray-600 space-y-2">
              <li>Field trial management for maize nitrogen scheduling (Surkhet)</li>
              <li>Rapeseed economic analysis (Dang District)</li>
              <li>French bean priming trials (Mugu)</li>
              <li>Extension services and surveys with local cooperatives</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h3 className="text-xl font-semibold">Gallery</h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="h-28 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Image</div>
              <div className="h-28 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Image</div>
              <div className="h-28 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Image</div>
              <div className="h-28 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Image</div>
            </div>
          </div>
        </section>

        <section id="cv" className="mt-12 bg-white p-6 rounded-2xl shadow text-center">
          <h3 className="text-xl font-semibold">Curriculum Vitae</h3>
          <p className="mt-2 text-sm text-gray-600">A downloadable PDF version of the CV is available. (Replace the sample file with your final PDF in <code>/public/assets/Dinesh_Regmi_CV.pdf</code>.)</p>
          <div className="mt-4">
            <a href="/assets/Dinesh_Regmi_CV.pdf" className="inline-block px-5 py-3 bg-emerald-600 text-white rounded-lg">Download CV (PDF)</a>
          </div>
        </section>

        <section id="contact" className="mt-12 bg-white p-8 rounded-2xl shadow">
          <h3 className="text-xl font-semibold">Contact</h3>
          <p className="mt-2 text-gray-600">I’m open to scholarship opportunities, research collaborations, and academic positions. Reach out via email or use the form below.</p>

          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div>
              <div className="text-sm text-gray-600"><strong>Email:</strong> <a href="mailto:dineshregmi9991@gmail.com" className="underline">dineshregmi9991@gmail.com</a></div>
              <div className="text-sm text-gray-600 mt-2"><strong>Phone:</strong> (+977) 9861352264</div>
              <div className="text-sm text-gray-600 mt-2"><strong>Address:</strong> Birendranagar, Surkhet, Nepal</div>
              <div className="mt-4">
                <a href="mailto:dineshregmi9991@gmail.com" className="inline-block px-4 py-2 border rounded-lg">Send email</a>
              </div>
            </div>

            <form className="bg-gray-50 p-4 rounded-lg">
              <label className="block text-sm font-medium">Your name</label>
              <input className="mt-1 w-full px-3 py-2 border rounded-lg" placeholder="Your name" />
              <label className="block text-sm font-medium mt-3">Email</label>
              <input className="mt-1 w-full px-3 py-2 border rounded-lg" placeholder="you@example.com" />
              <label className="block text-sm font-medium mt-3">Message</label>
              <textarea rows={4} className="mt-1 w-full px-3 py-2 border rounded-lg" placeholder="Hello — I am interested in..." />
              <div className="mt-4">
                <button type="button" className="px-4 py-2 bg-emerald-600 text-white rounded-lg">Send message</button>
              </div>
            </form>
          </div>
        </section>

        <div className="h-20" />
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <div>© {new Date().getFullYear()} Dinesh Regmi — All rights reserved.</div>
          <div className="mt-3 md:mt-0">Built for academic & scholarship applications.</div>
        </div>
      </footer>
    </div>
  );
}
