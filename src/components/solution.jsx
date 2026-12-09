
import { motion } from "framer-motion";

const solutions = [
  {
    title: "Human Resource Management",
    id: "hr-management",
    code: "H",
    desc: "Human resource management for staffing services and recruitment agencies.",
    link: "/solutions/hr-management",
  },
  {
    title: "Supply Chain Management",
    id: "supply-chain",
    code: "S",
    desc: "Streamlined supply chains for efficient business operations.",
  },
  {
    title: "Operations Management",
    id: "operations",
    code: "O",
    desc: "Smart solutions to improve workflows and operational efficiency.",
  },
  {
    title: "Financial Management",
    id: "financial-management",
    code: "F",
    desc: "Efficient financial planning, tracking, and business management.",
  },
  {
    title: "Workforce Management",
    id: "workforce-management",
    code: "W",
    desc: "Staffing services for recruitment agencies and workforce optimization.",
    link: "/solutions/workforce-management",
  },
  {
    title: "CRM Solutions",
    id: "crm",
    code: "C",
    desc: "CRM solutions for recruitment consultants to manage client relationships.",
  },
  {
    title: "Web Portals",
    id: "web-portals",
    code: "W",
    desc: "Custom web portals for recruitment agencies and business communication.",
  },
  {
    title: "Content Management System",
    id: "cms",
    code: "C",
    desc: "Easy content management for staffing agencies and efficient workflows.",
  },
  {
    title: "Document Management",
    id: "document-management",
    code: "D",
    desc: "Secure document handling for recruitment agencies and organized records.",
  },
  {
    title: "E-Learning Solutions",
    id: "elearning",
    code: "E",
    desc: "Professional e-learning solutions for staffing services and business efficiency.",
  },
  {
    title: "Asset Management",
    id: "asset-management",
    code: "A",
    desc: "Smart asset tracking for recruitment consultants and resource utilization.",
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="pt-[19px] sm:pt-[27px] pb-8 sm:pb-10 bg-white border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold font-serif-display text-slate-900 mb-3"
          >
            Solutions We <span className="text-[#c89b4e]">Deliver</span>
          </motion.h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Drawing on our software proficiency, we architect dynamic,
            dependable, and resilient tech solutions, bolstering businesses
            across diverse landscapes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              id={solution.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: index * 0.03 }}
              viewport={{ once: true }}
              onClick={() => {
                if (solution.link) {
                  window.location.href = solution.link;
                }
              }}
              className={`p-[15px] rounded-xl border border-gray-200/90 bg-white hover:border-[#c89b4e] hover:shadow-md transition-all duration-300 group flex flex-col justify-between ${
                solution.link ? "cursor-pointer" : ""
              }`}
            >
              <div>
                <div className="mb-3">
                  <span className="w-9 h-9 rounded-lg bg-[#07152b] text-white flex items-center justify-center font-bold text-sm tracking-wider group-hover:bg-[#80142a] transition-colors">
                    {solution.code}
                  </span>
                </div>

                <h3 className="font-bold text-[15px] sm:text-base text-slate-900 mb-2 leading-snug group-hover:text-[#80142a] transition-colors">
                  {solution.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal">
                  {solution.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
