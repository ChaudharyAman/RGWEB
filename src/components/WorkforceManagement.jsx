import { motion } from "framer-motion";
import { useEffect } from "react";

const workforceSteps = [
    {
        number: "01",
        title: "Workforce Requirement Analysis",
        desc: "Understanding business objectives, team structures, job responsibilities, skill requirements, and expected hiring timelines."
    },
    {
        number: "02",
        title: "Staffing Strategy and Planning",
        desc: "Defining the right mix of permanent, temporary, contractual, and project-based staffing according to operational needs."
    },
    {
        number: "03",
        title: "Candidate Sourcing",
        desc: "Reaching relevant talent pools and identifying professionals whose experience and capabilities match the role."
    },
    {
        number: "04",
        title: "Screening and Evaluation",
        desc: "Reviewing applications, experience, qualifications, and role suitability to help employers focus on relevant profiles."
    },
    {
        number: "05",
        title: "Interview and Selection Support",
        desc: "Coordinating communication, interview schedules, feedback, and selection activities between candidates and hiring teams."
    },
    {
        number: "06",
        title: "Joining and Workforce Coordination",
        desc: "Supporting hiring documentation, joining formalities, and communication to help new employees transition into the team."
    }
];

const benefits = [
    "A more organized approach to workforce planning.",
    "Access to candidate profiles relevant to business requirements.",
    "Flexible staffing options for changing workloads.",
    "Better coordination between hiring teams and candidates.",
    "Support with recruitment administration and documentation.",
    "More time for internal teams to focus on core business activities.",
    "A consistent process for current and future hiring needs.",
    "Workforce decisions aligned with operational priorities."
];

export default function WorkforceManagement() {
    useEffect(() => {
        document.title =
            "Workforce Management & Staffing Services | Resource Gateway";

        const description =
            "Resource Gateway provides workforce management and staffing services, recruitment support, and human resource management solutions to help businesses plan, hire, and coordinate effective teams.";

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
                <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full border border-[#c89b4e]/15" />
                <div className="absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-[#c89b4e]/5 blur-3xl" />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 sm:pt-28 sm:pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="max-w-3xl mx-auto text-center relative z-10"
                    >
                        <p className="text-base sm:text-lg font-semibold tracking-wider text-[#c89b4e] mb-4 uppercase">
                            Our Solutions / Workforce Management
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="relative z-10 max-w-6xl mx-auto mt-8 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-center"
                    >
                        <div>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display text-slate-900 leading-[1.12] tracking-tight">
                                Workforce{" "}
                                <span className="text-[#c89b4e]">
                                    Management
                                </span>
                            </h1>
                        </div>

                        <div>
                            <p className="text-slate-600 text-sm sm:text-base leading-[1.85]">
                                Build a capable, well-coordinated team with professional
                                staffing services and practical workforce management
                                support from Resource Gateway. We help organizations
                                understand their staffing requirements, connect with
                                relevant talent, and bring structure to recruitment and
                                employee coordination. Our approach brings workforce
                                planning and human resource management together so that
                                people-related decisions remain aligned with business goals.
                            </p>

                            <p className="text-slate-600 text-sm sm:text-base leading-[1.85] mt-4">
                                Whether you are expanding a team, filling an important
                                vacancy, or managing changing operational needs, our
                                recruitment support is designed around your requirements.
                                As a recruitment agency and staffing partner, we focus on
                                clear communication, relevant candidate evaluation, and
                                organized hiring coordination for businesses, including
                                those exploring recruitment agencies in Delhi.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>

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
                        People. Planning. Performance.
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-bold font-serif-display text-slate-900 mb-4">
                        Workforce Management Solutions for Business Growth
                    </h2>
                    <div className="h-1 w-16 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        A productive organization needs more than a team of employees;
                        it needs the right people in the right roles, clear responsibilities,
                        and processes that help everyone work effectively. Workforce
                        management connects staffing plans with day-to-day business
                        requirements. Resource Gateway supports businesses with a structured
                        approach to identifying workforce gaps, planning recruitment activity,
                        coordinating hiring, and supporting employee-related administration.
                        By understanding your goals and working requirements, we help make
                        staffing decisions more considered, practical, and responsive to
                        changing business priorities.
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
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#c89b4e] mb-3">
                        Workforce Planning
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Professional Staffing Services for Different Business Needs
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-4">
                        Every business has a different workforce structure. Some
                        organizations need permanent employees for long-term roles,
                        while others require additional people for a defined project,
                        a busy season, or a temporary increase in demand. Our staffing
                        services are planned around the role, required experience,
                        expected duration, and working needs shared by the employer.
                        This helps create a clearer hiring brief before candidate
                        sourcing begins and keeps the recruitment activity focused
                        on the actual requirement.
                    </p>

                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        Resource Gateway can support permanent staffing, temporary
                        staffing, contractual hiring, and project-based workforce
                        requirements. A considered staffing plan also looks at team
                        capacity, reporting responsibilities, joining timelines, and
                        the skills needed to perform each role. When these details are
                        understood early, businesses can communicate vacancies more
                        clearly and evaluate candidates against consistent criteria.
                        Our objective is to make staffing coordination simpler and
                        help employers approach workforce expansion with confidence.
                    </p>
                </motion.div>

                {/* Workforce Planning */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Workforce Planning for Sustainable Business Operations
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-4">
                        Workforce planning helps employers understand whether
                        their existing teams have the capacity and capabilities
                        required to meet business objectives. It involves
                        reviewing current roles, identifying skill gaps,
                        anticipating upcoming requirements, and deciding when
                        additional employees may be needed. A practical plan
                        can also consider employee availability, expected
                        workloads, reporting structures, and the time required
                        to recruit and onboard new team members. These details
                        give managers a clearer picture of how staffing
                        decisions may affect daily operations.
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        Working with a staffing partner can help bring structure
                        to this exercise. Employers can outline immediate
                        vacancies as well as possible future requirements, then
                        prioritize roles according to business impact and
                        urgency. Recruitment consultants can use this
                        information to understand the profile being sought and
                        coordinate the next stages of the hiring process.
                        Workforce planning is not only about filling open
                        positions; it is about building a team structure that
                        can adapt as responsibilities, customer demand, and
                        organizational priorities change. Reviewing the plan
                        periodically helps businesses keep recruitment activity
                        connected to real operational needs.
                    </p>
                </motion.div>

                {/* Recruitment Process */}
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
                            A Structured Recruitment and Staffing Process
                        </h2>
                        <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                        <p className="text-sm sm:text-base text-slate-600 leading-[1.85] max-w-3xl">
                            Successful workforce planning depends on a recruitment
                            process that is easy to understand and consistently
                            coordinated. Our process starts with the employer's
                            requirements and moves through sourcing, screening,
                            interview coordination, and joining support. The steps
                            can be adapted to the role and hiring brief, while
                            maintaining clear communication between the business
                            and prospective candidates.
                        </p>
                    </motion.div>

                    <div className="relative max-w-5xl rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-5 sm:p-8">
                        <div className="absolute left-[23px] sm:left-[27px] top-8 bottom-8 w-px bg-gradient-to-b from-[#c89b4e] via-gray-300 to-[#c89b4e]" />
                        <div className="space-y-9 sm:space-y-10">
                            {workforceSteps.map((step, index) => (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, x: -15 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.45, delay: index * 0.07 }}
                                    viewport={{ once: true }}
                                    className="relative flex gap-5 sm:gap-7 items-start group"
                                >
                                    <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 shrink-0 rounded-full bg-[#07152b] border-[3px] border-white shadow-[0_0_0_1px_#c89b4e,0_6px_18px_rgba(7,21,43,0.16)] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                                        <span className="text-2xl sm:text-3xl leading-none font-serif text-[#c89b4e] drop-shadow-sm" aria-hidden="true">
                                            ➜
                                        </span>
                                    </div>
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

                {/* Recruitment Agency and Consultants */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Recruitment Agency Support and Experienced Consultants
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-4">
                        Choosing a recruitment partner is an important part of
                        building a dependable team. A recruitment agency should
                        take time to understand the vacancy, the work environment,
                        the skills required, and the expectations attached to the
                        position. Recruitment consultants help connect these
                        requirements with candidate profiles by coordinating
                        communication and supporting the evaluation process.
                        The focus should be on suitability and role relevance,
                        not simply on forwarding a large number of applications.
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        Businesses comparing recruitment agencies in Delhi may
                        have different priorities depending on their sector,
                        location, hiring volume, and urgency. It is useful to
                        discuss the recruitment process, expected timelines,
                        screening approach, and communication responsibilities
                        before beginning an assignment. Resource Gateway aims
                        to keep these stages transparent so employers can make
                        informed decisions. Our recruitment consultants staffing
                        agency approach brings recruitment coordination and
                        staffing requirements into one conversation, helping
                        businesses plan hiring activity with greater clarity.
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
                        Human Resource Management and Employee Coordination
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-4">
                        Workforce management and human resource management work
                        closely together. Recruitment brings people into an
                        organization, while HR processes help establish the
                        structure and communication employees need once they
                        join. These activities may include onboarding
                        coordination, employee records, attendance and leave
                        administration, policy communication, and support for
                        routine employee-related queries. Clear processes help
                        businesses maintain accurate information and provide
                        employees with a more organized workplace experience.
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        An effective approach considers both organizational
                        requirements and the employee journey. Job expectations
                        should be communicated clearly, joining documents should
                        be handled carefully, and responsibilities should be
                        understood by the relevant teams. Consistent coordination
                        can reduce avoidable confusion and make it easier for
                        managers to understand workforce needs. By connecting
                        recruitment support with practical HR coordination,
                        businesses can create a more consistent approach to
                        managing people and supporting day-to-day operations.
                    </p>
                </motion.div>

                {/* Flexible Workforce */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Flexible Workforce Solutions Across Industries
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-4">
                        Workforce requirements vary across industries and
                        business models. An office-based organization may
                        prioritize administrative, finance, or customer support
                        roles, while a manufacturing or logistics business may
                        need operational staff with specific practical skills.
                        Technology, retail, healthcare, education, and service
                        businesses also have distinct role expectations and
                        staffing cycles. Understanding these differences is
                        essential when preparing a hiring plan and assessing
                        whether a candidate is suitable for a particular role.
                    </p>
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        A flexible staffing agency should consider the nature
                        of the work, required experience, team size, location,
                        and expected duration of the requirement. Businesses
                        may need support for a single specialist vacancy or
                        several positions during an expansion. Resource Gateway
                        works from the details shared by each organization to
                        shape a relevant recruitment and staffing approach.
                        This keeps workforce decisions connected to actual
                        operational needs instead of relying on a one-size-fits-all
                        hiring model.
                    </p>
                </motion.div>

                {/* Why Choose Us */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Why Choose Resource Gateway for Workforce Management?
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85] mb-5">
                        Managing people and hiring activity can take significant
                        time when requirements, communication, and documentation
                        are handled separately. A coordinated workforce
                        management approach helps bring these activities into
                        a clearer process. Resource Gateway focuses on
                        understanding the business requirement, keeping
                        recruitment communication organized, and supporting
                        staffing decisions that reflect the role and the
                        organization. We believe a useful recruitment
                        relationship begins with listening carefully and
                        setting clear expectations.
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-4">
                        {benefits.map((benefit, index) => (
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

                {/* Closing Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        Build a Workforce That Supports Your Business Goals
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        The right workforce strategy helps an organization
                        respond to current responsibilities while preparing
                        for future growth. It starts with a clear understanding
                        of the work, continues through thoughtful recruitment
                        and staffing, and is strengthened by consistent employee
                        coordination. Whether you are reviewing your staffing
                        structure, planning a new team, or looking for recruitment
                        support, Resource Gateway can discuss the requirements
                        with you and help identify a suitable way forward.
                        Share your roles, expected timelines, and essential
                        skills so that the next steps can be planned around
                        your business priorities.
                    </p>
                </motion.div>

                {/* Choosing a Staffing Partner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <h2 className="text-xl sm:text-2xl font-bold font-serif-display text-slate-900 mb-4">
                        What to Look for in a Staffing Partner
                    </h2>
                    <div className="h-1 w-14 rounded-full bg-[#c89b4e] mb-5" />
                    <p className="text-sm sm:text-base text-slate-600 leading-[1.85]">
                        Before selecting a staffing agency, employers should
                        explain the role, essential skills, experience level,
                        work location, and expected joining schedule. They
                        should also understand how candidate profiles will be
                        sourced, what screening steps will be followed, and
                        who will coordinate interviews and feedback. Clear
                        expectations make it easier for both sides to work
                        toward the same hiring outcome. It is equally important
                        to communicate any role-specific requirements early,
                        including shift patterns, travel expectations, or
                        project duration where relevant. A recruitment partner
                        should encourage this discussion and keep the process
                        transparent. These practical checks can help businesses
                        compare recruitment agencies in Delhi or elsewhere on
                        the basis of service approach and role understanding,
                        rather than choosing only by the number of profiles
                        shared. The right working relationship is built on
                        relevant communication, realistic timelines, and a
                        shared understanding of what the organization needs.
                    </p>
                </motion.div>

                {/* Final CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="relative mt-14 overflow-hidden rounded-2xl bg-gradient-to-br from-[#07152b] via-[#0b1d38] to-[#102746] px-7 py-12 sm:px-12 sm:py-14 shadow-[0_24px_60px_rgba(7,21,43,0.18)]"
                >
                    <div className="absolute -top-24 -right-16 w-72 h-72 rounded-full border border-[#c89b4e]/20" />
                    <div className="absolute -top-12 -right-4 w-52 h-52 rounded-full border border-[#c89b4e]/15" />
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#c89b4e]/5 rounded-full blur-3xl" />

                    <div className="relative z-10 max-w-3xl">
                        <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#c89b4e] mb-4">
                            Let's Build Your Team
                        </p>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif-display text-white leading-tight mb-5">
                            Plan Your Workforce{" "}
                            <span className="text-[#c89b4e]">
                                with Confidence
                            </span>
                        </h2>
                        <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
                            From staffing requirements to recruitment
                            coordination, Resource Gateway helps businesses
                            take a more organized approach to building and
                            managing teams. Get in touch to discuss your
                            workforce needs and explore a practical staffing
                            solution for your organization.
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
