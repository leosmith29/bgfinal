
import CountDown from '../component/CountDown'
import HeroComponent from '../component/HeroComponent'
import NewsFlash from '../component/NewsFlash'
import { TextAndImage, TextAndIcons } from "../component/TextAndImage";
import TotalPrize from '../component/TotalPrize'
import { FaRegChessKnight } from "react-icons/fa6";
import { HiOutlineLightBulb } from "react-icons/hi";
import { PiUsersThree } from "react-icons/pi";
import { GiPodiumWinner } from "react-icons/gi";
import { IoMedalOutline } from "react-icons/io5";
import CenteredText from '../component/CenteredText';
import Sponsorship from '../component/Sponsorship';
import PrizesComponent from '../component/PrizesComponent';
import KingClash from '../component/KingClash';
import TimeTable from '../component/TimeTable';
import TextAndGrid from '../component/TextAndGrid';
import Investors from '../component/Investors';
import Members from '../component/Members';
import member1 from "../assets/imgs/members/ViceChairman.jpg";
import welfare from "../assets/imgs/members/Lucky John secetary.jpg";
import logistic from "../assets/imgs/members/emeka.jpg";
import pro from "../assets/imgs/members/chidi.jpg";
import tech from "../assets/imgs/members/Chukwudobe Kevin.jpg";
import avatar from "../assets/imgs/members/avatar.png";
import ResitrationForm from '../component/ResitrationForm';
import AdvertComponent from '../component/AdvertComponent';
import NewsSwiper from '../component/BlogsComponent';
import Footer from '../component/Footer';

const HomePage = () => {
    const featured = [
        { icon: <PiUsersThree />, title: "Family", body: "We foster a sense of belonging, respect, and mutual support." },
        { icon: <FaRegChessKnight />, title: "Stategy", body: "We champion the art of critical thinking and foresight." },
        { icon: <GiPodiumWinner />, title: "Sportsmanship", body: "We champion the art of critical thinking and foresight." },
        { icon: <IoMedalOutline />, title: "Legacy", body: "We are dedicated to preserving and elevating our rich gaming culture" },

    ]
    const whyDraughtMatters = [
        { icon: <FaRegChessKnight />, title: "Problem-Solving Skills", body: "Players must constantly adapt to the opponent's moves" },
        { icon: <HiOutlineLightBulb />, title: "Spatial Reasoning", body: "Understanding board control and piece structure is paramount" },
        { icon: <GiPodiumWinner />, title: "Discipline", body: "The game teaches the value of patience and the consequences of a single hasty move" }
    ]
    const members = [
        {
            id: 1,
            name: 'Joel IQ Hart',
            role: 'Chairman',
            img: member1
        },
        {
            id: 2,
            name: 'Chief Emeka Madu',
            role: 'Head Logistics and Ops',
            img: logistic
        },
        {
            id: 3,
            name: 'Hon Gbenga',
            role: 'Secretary',
            img: avatar
        },
        {
            id: 4,
            name: 'Chidi Iwu',
            role: 'PRO',
            img: pro
        },
        {
            id: 5,
            name: 'Chukwudobe Kevin',
            role: 'Director Technical',
            img: tech
        },
        {
            id: 6,
            name: 'Sir John',
            role: 'Welfare Officer',
            img: welfare
        }
    ]
    return (
        <div>

            <HeroComponent />
            <NewsFlash />
            <TotalPrize />
            <CountDown />
            <TextAndImage title='About Board Game Family (BGF)' body="Nigeria's premier organization for board game enthusiasts, creating a supportive ecosystem that nurtures talent from grassroots passion to professional excellence." imageLeft={true} />
            <TextAndImage title="OUR MISSION" body="Nigeria's premier organization for board game enthusiasts, creating a supportive ecosystem that nurtures talent from grassroots passion to professional excellence." imageLeft={false} titleSize='small' />
            <TextAndImage title="OUR VISION" body="Nigeria's premier organization for board game enthusiasts, creating a supportive ecosystem that nurtures talent from grassroots passion to professional excellence." imageLeft={true} titleSize='small' />
            <TextAndIcons title='OUR CORE VALUES' body='We are dedicated to preserving and elevating our rich gaming culture. Every Move Matters. Every Member Counts' features={featured} titleSize='small' />
            <CenteredText />
            <TextAndImage title="Ancient Origins" body="With a history stretching back millennia to ancient Mesopotamia, the game of Draughts (or Checkers) is a titan of strategic thought. Its elegant simplicity—easy to learn, yet profoundly difficult to master—has ensured its place in cultures across the globe." imageLeft={true} titleSize='small' imageUnder={true} />

            <TextAndIcons title='Why Draughts Matters Today' body='' features={whyDraughtMatters} titleSize='large' />
            <Sponsorship />
            <PrizesComponent />
            <KingClash />
            <TimeTable />
            <TextAndImage title='Welcome, everyone, to a landmark event for our growing family!' titleSize='small' body="At Board Game Family, we believe that board games like Draughts are not just a pastime; they are a language that connects generations, a tool that sharpens the mind, and a foundation for lasting friendships. For generations, this game has been the centerpiece of social gatherings across Nigeria, and it is our honour to provide it with a grand stage. This year, we have designed a spectacular two-day event. Read More" imageLeft={true} />
            <TextAndGrid />
            <Investors />
            <Members />
            <Members title='Event Committee Members' members={members} />
            <ResitrationForm />
            <AdvertComponent />
            <NewsSwiper />
            <Footer />
        </div>

    )
}

export default HomePage