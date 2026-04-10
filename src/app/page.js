import Image from "next/image";

export default function Home() {
  const cards = [
    { id: 1, img: "/1.png", title: "Web Development" },
    { id: 2, video: "/it-video.mp4", title: "IT Learning Video" },
    { id: 3, img: "/it2.jpg", title: "Digital Marketing" },
    { id: 4, img: "/images.jpg", title: "Cyber Security" },
    { id: 5, img: "/images (3).jpg", title: "App Development" },
    { id: 6, img: "/photo-1762784574791-ded574c44c1f.avif", title: "Data Science" },
    { id: 7, img: "/photo-1773966071293-bea3d7646fd1.avif", title: "AI Learning" },
    { id: 8, img: "/photo-1774901128187-22df3f261ad8.avif", title: "Freelancing" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans dark:bg-black">

     
      {/* NAVBAR */}
      <nav className="w-full flex items-center justify-between px-8 py-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white fixed top-0 left-0 z-50">
        <h1 className="text-lg font-bold leading-tight">
          IT Learning
          <p className="text-xs font-normal">MD. Bashir Ahamed</p>
        </h1>

        <div className="flex gap-6 text-sm font-medium">
          <a href="#" className="flex items-center gap-1">🏠 Home</a>
          <a href="#" className="flex items-center gap-1">ℹ️ About</a>
          <a href="#" className="flex items-center gap-1">🛠️ Services</a>
          <a href="#" className="flex items-center gap-1">📞 Contact</a>
        </div>
      </nav>

     

      {/* MAIN */}
      <main className="flex flex-1 w-full mt-20">

        {/* LEFT */}
        <div className="w-1/2 flex flex-col items-center justify-center px-10 gap-6">
          <Image
            src="/darjeling.jpg"
            alt="Main"
            width={240}
            height={220}
              className="rounded-full shadow-lg -mt-10"
          />

          <h1 className="text-2xl font-bold text-center">
            The Thinking of world-wide IT Learning
          </h1>

          <h1 className="text-2xl font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent text-center">
            Reflecting best in the world-class IT learning
          </h1>

          <h1 className="text-justify text-center">The global demand for IT education is experiencing unprecedented growth, driven by digital transformation and a shortage of skilled professionals in AI, cybersecurity, and software development. The global e-learning market is accelerating, projected to reach $1 trillion by 2028. Key trends include: 
Facebook
Facebook
 +1
Regional Growth: High demand in India (20%+ growth), LATAM (15-20% growth), and MENA (18-20% growth).
Key Skill Areas: The highest demand is for skills in Data Science, Machine Learning, Cloud Technologies, and Cybersecurity.
Education Trends: The shift toward online, flexible, and lifelong learning.
Top Education Locations: USA, Canada, Germany, and Australia are premier destinations for technical education. 
Facebook
Facebook
 +3
Regional IT Education Trends (2025–2026):
LATAM: The EdTech market is growing at 15-20% per year, with a high focus on software development and data analysis.
EUROPE: High demand for cybersecurity and AI, with the market valued at roughly $25 billion.
INDIA: A booming market driven by a young population, aiming to fill massive IT roles. 
Facebook
Facebook
Key Drivers of Demand:
Digitalization: Massive adoption of artificial intelligence and cloud computing across industries.
Shortage of Talent: A significant gap between industry needs and traditional university curricula.
Online Learning: Increased accessibility via EdTech platforms for working professionals.
Government Initiatives: High government support for IT literacy in developing regions. 
Facebook
Facebook
 +2
 The success history of the Information Technology (IT) world is a progression from early mechanical calculation to the modern era of ubiquitous computing, driven by major innovations in hardware, software, and networking. 
Ankara Üniversitesi
Ankara Üniversitesi
 +1
Key Periods in IT History
Premechanical Age (3000 BC - 1450 AD): Early foundations for communication and calculation.
Mechanical Age (1450 - 1840): Introduction of mechanical computing devices.
Electromechanical Age (1840 - 1940): Development of telecommunications (telegrams, telephone) and early electronic systems.
Electronic Age (1940 - Present): The rapid evolution from mainframes to personal computers, the internet, and AI. 
Ankara Üniversitesi
Ankara Üniversitesi
 +3
Success Drivers and Key Milestones
The Rise of Tech Giants: Companies like IBM (founded in 1924) paved the way for business computing.
The PC Revolution: Founded in 1975, Microsoft played a pivotal role in democratizing computer software.</h1>
        </div>

        {/* RIGHT GRID */}
        <div className="w-1/2 grid grid-cols-2 gap-6 p-6 auto-rows-fr">

          {cards.map((item) => (
            <div
              key={item.id}
              className="h-[260px] border border-indigo-400 rounded-xl overflow-hidden flex flex-col bg-teal-500 dark:bg-teal-300 shadow-sm hover:shadow-xl hover:scale-[1.03] transition"
            >

              {/* MEDIA FIXED BOX */}
              <div className="h-[170px] w-full overflow-hidden">
                {item.video ? (
                  <video
                    src={item.video}
                    controls
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              {/* TITLE */}
              <div className="flex-1 flex items-center justify-center">
                <p className="font-semibold text-center px-2">
                  {item.title}
                </p>
              </div>

            </div>
          ))}

        </div>
      </main>

      {/* FORM */}
      <div className="w-full px-6 py-16 bg-white dark:bg-black flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-6">IT Institute Admission Form</h2>

        <form className="w-full max-w-lg flex flex-col gap-4">
          <input className="p-3 border rounded-lg" placeholder="Full Name" />
          <input className="p-3 border rounded-lg" placeholder="Email" />
          <input className="p-3 border rounded-lg" placeholder="Course Name" />
          <input className="p-3 border rounded-lg" placeholder="Phone Number" />
          <textarea className="p-3 border rounded-lg" placeholder="Message" />

          <button className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-3 rounded-lg">
            Submit
          </button>
        </form>
      </div>

      {/* FOOTER */}
      <footer className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-2 flex flex-col items-center gap-4">
        <h3 className="text-lg font-semibold">Follow Us</h3>
        <div className="flex gap-6 text-sm">
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
          <a href="#">LinkedIn</a>
          <a href="#">YouTube</a>
        </div>

        <p className="text-xs">© 2026 IT Learning Institute. All rights reserved.</p>
      </footer>

    </div>
  );
}