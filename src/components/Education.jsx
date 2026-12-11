import { useState } from 'react'
import univlogo from '../assets/cvsu.png'
import hslogo from '../assets/gvbinhs.png'
import elemlogo from '../assets/les.png'
import ScrollAnimation from './ScrollAnimation'



const school = [

    {
        id: 'univ',
        logo: univlogo,
        name: 'CAVITE STATE UNIVERSITY - SILANG',
        program: 'Bachelor of Science in Information Technology',
        year: '2025 - Present',
        desc: 
            [ 'Iskolar ng Bayan ng Silang' ]
    },

    {
        id: 'senior-high',
        logo: hslogo,
        name: 'Gen. Vito Belarmino Integrated National High School',
        program: 'Science, Technology, Engineering, & Mathematics (STEM)',
        year: '2023 - 2025',
        desc:
            [ 'Graduated with High Honors (2025)', 
                'Appointed as Auditor in STEM Society (2024)',
                'Participation in English Week Essay Writing Contest (2025)',
                'Participation in Buwan ng Wika Essay Writing Contest (2025)',
                '1st Place Science Quiz Bee Duo (2024)',
                'Finished Grade 11 with High Honors (2024)',
                'Impact Award for "HER-STORY: THE LIVED EXPERIENCES OF FEMALE BREADWINNERS", Individual Qualitative Research (2024)',
                'Top 10 Awardee Science Quiz Bee (2023)',
                '1st Place in English Week Essay Writing Contest (2023)',
                'Re-appointed in Samahan ng mga Mag-aaral Sa Interbensiyon sa Pagbasa (MaSIPag) as Grade 11 Representative (2023) and Grade 12 Chairperson (2024)',
            ]
    },

    {
        id: 'junior-high',
        logo: hslogo,
        name: 'Gen. Vito Belarmino Integrated National High School',
        program: 'Junior High School',
        year: '2018 - 2023',
        desc: 
            [ 'Finished Grade 10 with High Honors', 
                'Appointed as Grade 10 Representative in Samahan ng mga Mag-aaral sa Interbensiyon sa Pagbasa (MaSIPag)',
                'Consistent honor student',
        ]
    },

    {
        id: 'elem',
        logo: elemlogo,
        name: 'Litlit Elementary School',
        program: 'Elementary',
        year: '2012 - 2018',
        desc:
            [   '2nd Place in Nutrition Month Essay Writing Contest (2017)',
                'Participation in Municipal School Press Conference, Editorial Writing English Category (2017)',
                'Little Teacher for Teachers Month (2016 & 2017)',
                'Participation in History Quiz Bee (2016)',
                'Consistent honor student since 2014', 
            ]
    }
]


function Education() {

    const [openId, setOpenId] = useState(null);

    /* when clicked an expanded panel, it will collapse */
    /* when clicked another panel, it will expand, and the previous expanded panel will collapse */
    const toggle = (id) => {
        setOpenId((current) => (current === id ? null : id));
    };


    return (
        <section className="educ section" id="educ">
            <div className="educ-cont">
                <div className="educ-inner">
                    <ScrollAnimation direction="up" delay={0.20}> 
                    <h2 className="educ-head"> ACADEMIC <span className="head-yellow">BACKGROUND </span></h2>
                    </ScrollAnimation>

                    <ul className="educ-school">
                        {school.map((school, i) => {
                            const isOpen = openId === school.id; 
                

                        return (
                            <ScrollAnimation as="li" key={school.id} direction="left" delay={i * 0.08}>
                            <div className={`educ-id ${isOpen ? 'open' : ''}`}>

                            <button 
                                type="button" 
                                className="educ-header"
                                onClick={() => toggle(school.id)}
                                aria-expanded={isOpen}
                                aria-controls={'panel-$school.id}'}>

                                <span className="educ-logo">
                                    <img src={school.logo} alt={'${school.name} logo'} />
                                </span>

                                <span className="educ-title">
                                    <span className="school-name">{school.name}</span>
                                    <span className="program">{school.program}</span>
                                </span>

                                <span className="educ-year">{school.year}</span>
                                <span className="educ-expand"> + </span>
                            </button>

                            {isOpen && (
                                <div className="educ-desc-cont">
                                    <p className="educ-desc"> ACHIEVEMENTS </p>
                                        <ul>
                                            {school.desc.map((achieve) => (
                                                <li key={achieve}>{achieve}</li>
                                                ))}
                                        </ul>
                                </div>
                            )}
                            </div>
                            </ScrollAnimation>
                        );
                    })}
                </ul>
                </div>
            </div> 
        </section>
    );
}

export default Education