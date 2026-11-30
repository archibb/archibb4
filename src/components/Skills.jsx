const skillSet = [
    "HTML", "CSS", "React", "Git & Github", "UX/UI Design" 
]

function Skills() {
    return (
        <section id="skills" className="skills section">
            <div className="skills-cont">
                    <div className="skills-head">
                        <h2>
                            MY <span className="head-yellow">SKILLS</span>
                        </h2>
                    </div>

                        <ul className="skills-grid">
                            {skillSet.map((skill) =>(
                                <li className="skills-card" key={skill}>
                            {skill}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

export default Skills