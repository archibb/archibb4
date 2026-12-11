import { motion } from "motion/react"

const starts = {
    up: { y: 40 },
    left: { x: -40 },
    right: { x: 40 },
    zoom: { scale: 0.9 }
}

function ScrollAnimation({ children, as="div", direction = "up", delay = 0, once = false}) {
    const Tag = motion[as]

    return (
        <Tag
            className="reveal"
            initial={{ opacity: 0, ...starts[direction] }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1,
                transition: {duration: 0.6, delay, ease: "easeOut"}, 
            }}
            
            viewport={{ once, amount: 0.2 }}
            transition={{ duration: 0.3 }}>
                {children}
        </Tag>
    )
}

export default ScrollAnimation