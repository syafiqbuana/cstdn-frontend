'use client'
import { ChevronRight } from 'lucide-react';

export function MeetMemberButton() {

    const handleClick = () => {
        const memberSection = document.getElementById('members');
        memberSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    return (
        <button onClick={handleClick} className="mt-6 rounded-lg bg-transparent py-1.5 text-white">
            <div className="flex items-center gap-2 underline decoration-1 underline-offset-4 ">
                <span className="leading-none">Meet Our Members</span>
                <ChevronRight className="block h-4 w-4 translate-y-1px" />
            </div>
        </button>
    );
}