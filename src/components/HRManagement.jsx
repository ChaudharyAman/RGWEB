
import { motion } from "framer-motion";
import { useEffect } from "react";

const recruitmentSteps = [
    {
        number: "01",
        title: "Requirement Analysis",
        desc: "Understanding business goals, job descriptions, required qualifications, and experience levels."
    },
    {
        number: "02",
        title: "Candidate Sourcing",
        desc: "Identifying relevant professionals whose skills and experience match available opportunities."
    },
    {
        number: "03",
        title: "Screening and Evaluation",
        desc: "Reviewing candidate profiles, professional experience, and suitability for specific roles."
    },
    {
        number: "04",
        title: "Interview Coordination",
        desc: "Supporting communication and coordination between candidates and hiring teams."
    },
    {
        number: "05",
        title: "Selection Support",
        desc: "Helping businesses evaluate suitable candidates and make informed hiring decisions."
    },
    {
        number: "06",
        title: "Hiring Coordination",
        desc: "Supporting recruitment documentation and coordination during the hiring process."
    }
];

export default function HRManagement() {

    // SEO Meta Information
    useEffect(() => {
        document.title =
            "Human Resource Management & Staffing Services | Resource Gateway";

        const description =
            "Explore professional human resource management, staffing services and recruitment solutions. Connect with Resource Gateway for reliable hiring and workforce support.";

        let metaDescription = document.querySelector(
            'meta[name="description"]'
        );

        if (!metaDescription) {
            metaDescription = document.createElement("meta");
            metaDescription.setAttribute("name", "description");
            document.head.appendChild(metaDescription);
        }

        metaDescription.setAttribute("content", description);
    }, []);

    return (
        <section className="bg-white min-h-screen">

            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-white to-[#f3f5f8] border-b border-gray-200">
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">

                    {/* Top Label */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-3xl mx-auto text-center relative z-10"
                    >
                        <p className="text-base sm:text-lg font-semibold tracking-wider text-[#c89b4e] mb-4 uppercase">
                            Our Solutions / Human Resource Management
                        </p>
                    </motion.div>

                    {/* Left & Right Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative z-10 max-w-6xl mx-auto mt-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center"
                    >

                        {/* Left Side - Heading */}
                        <div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display text-slate-900 leading-[1.12] tracking-tight">
                                Human Resource{" "}
                                <span className="text-[#c89b4e]">
                                    Management
                                </span>
                            </h1>
                        </div>

                        {/* Right Side - Paragraph */}
                        <div>
                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                                Build a stronger workforce with our professional
                                staffing services and human resource management
                                solutions. As a trusted recruitment agency and
                                staffing agency, we provide end-to-end recruitment
                                services to help businesses identify, attract,
                                and hire the right talent.
                            </p>

                            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
                                Our staffing solutions support business needs
                                through experienced recruitment consultants and
                                tailored workforce solutions. Businesses exploring
                                recruitment agencies in Delhi can benefit from
                                structured hiring strategies, candidate coordination,
                                and recruitment consent practices that create a
                                smooth hiring experience.
                            </p>
                        </div>

                    </motion.div>
                </div>
            </div>

            {/* HR Solutions Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">

                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="w-full mb-14 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-[#fbf8f1] p-6 sm:p-9 shadow-[0_12px_35px_rgba(15,23,42,0.045)] relative overflow-hidden"
                >
                    <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-[#c89b4e] via-[#e7d2a7] to-transparent" />
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#c89b4e] mb-3">
                        People. Potential. Progress.
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif-display text-slate-900 mb-4">
                        Our HR Services
                    </h2>
                    <div className="h-1 w-16 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        Simple and effective human resource services that support
                        your business at every stage of hiring. Our approach
                        focuses on understanding organizational requirements,
                        finding suitable professionals, and creating structured
                        recruitment processes that support business growth.
                        From initial workforce planning to employee coordination,
                        we help businesses develop reliable and productive teams.
                    </p>
                </motion.div>

                {/* Staffing Services */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Professional Staffing Services for Growing Businesses
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        Finding qualified employees is an important responsibility
                        for every growing organization. Our staffing services help
                        businesses identify suitable candidates according to job
                        responsibilities, experience requirements, and organizational
                        goals. We understand that different companies have different
                        hiring needs, which is why flexible recruitment solutions
                        are important.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        As a professional staffing agency, we support businesses
                        with permanent staffing, temporary hiring, contractual
                        recruitment, and project-based staffing requirements.
                        Our approach focuses on connecting organizations with
                        relevant talent while improving hiring coordination and
                        reducing unnecessary recruitment delays. We aim to make
                        the hiring process more organized, practical, and aligned
                        with business expectations. Businesses can use this support when expanding into new locations, replacing team members, or responding to seasonal demand. A clear staffing plan helps define the number of employees required, the skills each role needs, and the expected hiring timeline. This makes recruitment more focused and helps employers use their time and resources effectively.
                    </p>
                </motion.div>

                {/* End-to-End Recruitment - Creative Timeline */}
                <div className="mb-16">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="mb-12 border-b border-slate-200 pb-6"
                    >
                        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#c89b4e] mb-3">
                            Our Approach
                        </p>

                        <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                            End-to-End Recruitment Services
                        </h2>
                        <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
                            Recruitment involves several important stages,
                            from understanding job requirements to selecting
                            the right candidate. Our structured approach
                            supports businesses throughout the hiring journey,
                            ensuring better coordination, relevant candidate
                            selection, and a more efficient recruitment experience.
                        </p>
                    </motion.div>

                    {/* Recruitment Journey */}
                    <div className="relative max-w-5xl rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-5 sm:p-8">

                        {/* Connecting Line */}
                        <div className="absolute left-[23px] sm:left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-[#c89b4e] via-gray-300 to-[#c89b4e]" />

                        <div className="space-y-9 sm:space-y-10">
                            {recruitmentSteps.map((step, index) => (
                                <motion.div
                                    key={step.number}
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{
                                        duration: 0.45,
                                        delay: index * 0.07
                                    }}
                                    viewport={{ once: true }}
                                    className="relative flex gap-5 sm:gap-7 items-start group"
                                >

                                    {/* Number */}
                                    <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-[#07152b] border-[3px] border-white shadow-[0_0_0_1px_#c89b4e,0_6px_18px_rgba(7,21,43,0.16)] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                        <span className="text-xl sm:text-2xl font-bold text-[#c89b4e]">
                                            ➜
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 pt-1 pb-4 border-b border-slate-200 group-hover:border-[#c89b4e]/60 transition-colors duration-300">
                                        <div className="flex flex-wrap items-center gap-3 mb-2">
                                            <h3 className="font-bold text-base sm:text-lg text-slate-900">
                                                {step.title}
                                            </h3>

                                            <span className="h-px w-8 bg-[#c89b4e] hidden sm:block" />
                                        </div>

                                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                                            {step.desc}
                                        </p>
                                    </div>

                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Recruitment Consultants */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Experienced Recruitment Consultants
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        Recruitment consultants play an important role in
                        connecting businesses with suitable professionals.
                        Effective recruitment requires an understanding of job
                        responsibilities, industry expectations, candidate
                        qualifications, and organizational requirements.
                        A structured recruitment process helps businesses
                        identify candidates who can contribute to their
                        long-term objectives.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        Businesses searching for recruitment agencies in Delhi
                        often need recruitment support that understands local
                        hiring requirements as well as wider talent needs.
                        Our recruitment-focused approach emphasizes candidate
                        relevance, clear communication, and organized hiring
                        coordination. The objective is to help organizations
                        make better recruitment decisions instead of simply
                        increasing the number of applications.
                    </p>
                </motion.div>

                {/* Human Resource Management */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Effective Human Resource Management
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        Human resource management extends beyond hiring new
                        employees. It also involves managing employee information,
                        maintaining documentation, coordinating workplace
                        activities, and supporting communication between
                        employees and management teams.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        Organized HR processes help businesses maintain employee
                        records, coordinate attendance and leave requirements,
                        manage onboarding documentation, and monitor workforce
                        activities. These practices improve administrative
                        coordination and help organizations create a more
                        structured working environment.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        Combining recruitment support with effective HR practices
                        helps businesses manage their workforce more consistently.
                        It also allows internal teams to focus on business
                        priorities while maintaining better employee coordination
                        and organizational efficiency.
                    </p>
                </motion.div>

                {/* Flexible Staffing */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Flexible Staffing Solutions Across Industries
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-4">
                        Every industry has unique workforce requirements.
                        Technology companies may need specialized technical
                        professionals, while manufacturing, healthcare, finance,
                        retail, and logistics organizations may require different
                        skills and staffing arrangements.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        A reliable recruitment agency should understand these
                        differences and align hiring support with specific
                        organizational needs. Our staffing solutions focus on
                        flexibility and practical recruitment support, helping
                        businesses address immediate vacancies, project-based
                        requirements, and long-term workforce expansion.
                        The right staffing strategy considers job responsibilities,
                        employee capabilities, and future business requirements. For employers comparing recruitment agencies in Delhi, it is useful to consider the agency's understanding of the required industry, its candidate screening approach, and the quality of its communication. A suitable staffing agency should explain the hiring process clearly and align its recommendations with the employer's expectations rather than offering a one-size-fits-all solution.
                    </p>
                </motion.div>

                {/* Documentation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Recruitment Documentation and Consent Management
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-none">
                        Proper documentation and communication are essential
                        throughout the recruitment process. Candidate profiles,
                        application details, interview records, and employment
                        documents should be handled through organized processes.
                        Recruitment consent is also important when collecting
                        and processing candidate information. Businesses should
                        maintain transparency, obtain appropriate consent, and
                        follow applicable privacy and data protection requirements.
                        Organized records improve communication between candidates,
                        employers, and recruitment teams while supporting a
                        professional hiring experience.
                    </p>
                </motion.div>

                {/* Benefits */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-5">
                        Why Choose Professional HR and Recruitment Support?
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5">
                        Managing recruitment internally can require considerable
                        time, resources, and coordination. Professional staffing
                        services and HR support can help businesses simplify
                        these responsibilities while allowing internal teams
                        to concentrate on their core operations.
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
                        {[
                            "Better coordination throughout the hiring process.",
                            "Access to relevant candidate profiles.",
                            "Flexible staffing arrangements for changing needs.",
                            "Improved workforce planning and employee management.",
                            "Organized recruitment documentation.",
                            "Reduced administrative complexity.",
                            "Support for business growth and expansion.",
                            "More structured recruitment activities."
                        ].map((benefit, index) => (
                            <li
                                key={index}
                                className="flex items-start gap-3 border-b border-gray-100 pb-3"
                            >
                                <span className="text-[#c89b4e] font-bold text-lg">
                                    ✓
                                </span>

                                <p className="text-sm text-slate-600 leading-relaxed">
                                    {benefit}
                                </p>
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* Final CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative mt-14 overflow-hidden rounded-2xl bg-gradient-to-br from-[#07152b] via-[#0b1d38] to-[#102746] px-7 py-12 sm:px-12 sm:py-14 shadow-[0_24px_60px_rgba(7,21,43,0.18)]"
                >

                    {/* Decorative Background */}
                    <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full border border-[#c89b4e]/20" />

                    <div className="absolute -top-12 -right-4 w-52 h-52 rounded-full border border-[#c89b4e]/15" />

                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#c89b4e]/5 rounded-full blur-3xl" />

                    {/* CTA Content */}
                    <div className="relative z-10 max-w-3xl">

                        <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#c89b4e] mb-4">
                            Let's Build Your Team
                        </p>

                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif-display text-white leading-tight mb-5">
                            Find the Right Talent{" "}
                            <span className="text-[#c89b4e]">
                                for Your Business
                            </span>
                        </h2>

                        <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                            From recruitment planning to staffing support, our
                            HR solutions help businesses build capable and
                            reliable teams. Connect with Resource Gateway to
                            discuss your hiring requirements and explore
                            professional staffing and recruitment solutions
                            that support your business growth.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-5">

                            <a
                                href="/#solutions"
                                className="inline-flex items-center gap-3 px-6 py-3 rounded-lg bg-[#c89b4e] text-[#07152b] text-sm font-bold shadow-lg shadow-black/10 hover:bg-white hover:-translate-y-0.5 transition-all duration-300"
                            >
                                Back to Solutions
                                <span>→</span>
                            </a>

                            <span className="text-sm text-gray-400">
                                Building stronger teams. Supporting better growth.
                            </span>

                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
