import React from 'react'
import chairman from "../assets/imgs/members/Chairman.jpg"
import vicechairman from "../assets/imgs/members/vicechairman.jpg"
import secretary from "../assets/imgs/members/Secretary.jpg"

const Members = ({
    title = "Meet Our Leaders",
    members = [],
    className = "",
    titleColor = "#137931"
}) => {
    // Default members data if none provided
    const defaultMembers = [
        {
            id: 1,
            name: 'Mohammad Ahmadu-Fulani',
            role: 'Chairman',
            img: chairman
        },
        {
            id: 2,
            name: 'Joel IQ Hart',
            role: 'Vice Chairman',
            img: vicechairman            
        },
        {
            id: 3,
            name: 'Ejiofor Ego',
            role: 'Secretary',
            img: secretary
        }
    ];

    const membersToDisplay = members.length > 0 ? members : defaultMembers;

    return (
        <section className={`mt-20 ${className}`}>
            <div>
                <h1
                    className="text-[clamp(2rem,6vw,4rem)] font-black text-center"
                    style={{ color: titleColor }}
                >
                    {title}
                </h1>
            </div>
            <div className='w-full gap-10 mt-10 justify-center flex flex-wrap'>
                {membersToDisplay.map((member) => (
                    <MemberCard
                        key={member.id}
                        name={member.name}
                        role={member.role}
                        img={member.img}
                    />
                ))}
            </div>
        </section>
    )
}

export default Members

export const MemberCard = ({ name = "John Doe", role = "Member", img = member1 }) => {
    return (
        <div className="flex flex-col items-center bg-white p-6 rounded-lg   duration-300 max-w-xs">
            <div className="w-44 h-44 mb-4">
                <img
                    src={img}
                    alt={`${name} - ${role}`}
                    className="w-full h-full object-cover rounded-full border-4 border-gray-100"
                />
            </div>
            <h3 className="text-xl font-semibold text-[#137931] text-center mb-2">{name}</h3>
            <p className="text-gray-600 capitalize text-center">{role}</p>
        </div>
    )
}

// Example usage:
/*
// Basic usage with default data
<Members />

// Custom title and color
<Members 
    title="Our Amazing Team" 
    titleColor="#2563eb"
/>

// Custom members data
const teamMembers = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "CEO",
        img: "/path/to/sarah.jpg"
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "CTO",
        img: "/path/to/michael.jpg"
    }
];

<Members 
    title="Executive Team"
    members={teamMembers}
    className="mb-20"
    titleColor="#059669"
/>
*/