const skills = ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Java', 'MySQL']
const experience = [] // sirf sachcha experience yahan likhna
const links = [
  ['GitHub', 'https://github.com/YOUR-USERNAME'],
  ['LinkedIn', 'https://linkedin.com/in/YOUR-ID'],
  ['Contact', 'mailto:YOUR-EMAIL'],
]

export default function Portfolio() {
  const card = 'rounded-2xl bg-snow p-6 text-pine'
  return (
    <div className="w-full max-w-3xl space-y-4 text-left">
      <section className={card}>
        <h2 className="text-2xl font-bold">About Me</h2>
        <p>I am an MCA graduate and frontend developer who enjoys building clean, responsive web interfaces.</p>
      </section>
      <section className={card}>
        <h2 className="text-2xl font-bold">Skills</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {skills.map((s) => <li key={s} className="rounded-full bg-pine px-4 py-1 text-snow">{s}</li>)}
        </ul>
      </section>
      <section className={card}>
        <h2 className="text-2xl font-bold">Projects</h2>
        <h3 className="font-semibold">Bright Future Tuition Management System</h3>
      </section>
      {experience.length > 0 && (
        <section className={card}>
          <h2 className="text-2xl font-bold">Experience</h2>
          {experience.map((e) => <p key={e}>{e}</p>)}
        </section>
      )}
      <nav className="flex justify-center gap-6 text-gold underline">
        {links.map(([label, url]) => <a key={label} href={url}>{label}</a>)}
      </nav>
    </div>
  )
}