import { Link } from 'react-router-dom';
import {
  BookOpen, Users, GraduationCap, Trophy, Star, Clock, Shield,
  ChevronRight, Target, Heart, Lightbulb
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';

const stats = [
  { icon: Users, label: 'Students Enrolled', value: '300+' },
  { icon: GraduationCap, label: 'Qualified Teachers', value: '30+' },
  { icon: Trophy, label: 'Years of Excellence', value: '40+' },
  { icon: Star, label: 'Board Results', value: '98%' },
];

const features = [
  {
    icon: Target,
    title: 'Academic Excellence',
    description: 'Rigorous curriculum aligned with state board standards, preparing students for competitive exams and higher education.',
  },
  {
    icon: Heart,
    title: 'Holistic Development',
    description: 'Beyond academics — sports, arts, music, and cultural activities that nurture well-rounded individuals.',
  },
  {
    icon: Shield,
    title: 'Safe Environment',
    description: 'CCTV-monitored campus, trained security staff, and a zero-tolerance policy for bullying.',
  },
  {
    icon: Lightbulb,
    title: 'Modern Learning',
    description: 'Smart classrooms, science labs, computer labs, and a well-stocked library for hands-on learning.',
  },
  {
    icon: Clock,
    title: 'Structured Schedule',
    description: 'Balanced timetable with dedicated slots for study, sports, activities, and revision.',
  },
  {
    icon: BookOpen,
    title: 'Expert Faculty',
    description: 'Experienced and passionate teachers with specialization in their subjects and modern teaching methods.',
  },
];

const announcements = [
  { date: 'Mar 28, 2026', title: 'Annual Sports Day — April 15th', tag: 'Event' },
  { date: 'Mar 25, 2026', title: 'Standard 10 Board Exam Results Announced', tag: 'Result' },
  { date: 'Mar 20, 2026', title: 'Summer Vacation: May 1 - June 10', tag: 'Notice' },
  { date: 'Mar 15, 2026', title: 'Parent-Teacher Meeting — March 30th', tag: 'Meeting' },
  { date: 'Mar 10, 2026', title: 'Science Exhibition Winners Declared', tag: 'Event' },
];

const tagColors = {
  Event: 'bg-blue-100 text-blue-700',
  Result: 'bg-green-100 text-green-700',
  Notice: 'bg-amber-100 text-amber-700',
  Meeting: 'bg-purple-100 text-purple-700',
};

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djItSDJ2LTJoMzR6bTAtMzBWMEgydjRoMzR6TTAgMzRoMnYtNEgwdjR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Shaping Tomorrow's
              <span className="text-amber-300"> Leaders</span> Today
            </h1>
            <p className="text-lg md:text-xl text-indigo-100 mb-8 leading-relaxed">
              At Nutan Vidya Mandir, we believe every child has unlimited potential.
              Our commitment to academic excellence, moral values, and holistic growth
              has been transforming lives for over four decades.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/student/signup">
                <Button size="lg" className="bg-amber-400 text-gray-900 hover:bg-amber-300 focus:ring-amber-400">
                  Enroll Now
                  <ChevronRight className="ml-1 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <stat.icon className="h-8 w-8 text-indigo-600 mx-auto mb-2" />
                <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Nutan Vidya Mandir?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Established in 1985, we have been a beacon of quality education in Nashik.
              Our school combines traditional values with modern teaching methodologies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="hover:shadow-md transition-shadow">
                <CardBody>
                  <div className="h-12 w-12 rounded-lg bg-indigo-50 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Latest Announcements</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {announcements.map((item, i) => (
              <Card key={i} className="hover:shadow-md transition-shadow">
                <CardBody className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${tagColors[item.tag]}`}>
                        {item.tag}
                      </span>
                      <span className="text-xs text-gray-400">{item.date}</span>
                    </div>
                    <h3 className="text-gray-900 font-medium">{item.title}</h3>
                  </div>
                  <ChevronRight className="h-5 w-5 text-gray-400 flex-shrink-0" />
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Join Our Family?</h2>
          <p className="text-gray-600 mb-8">
            Admissions are open for the academic year 2026-27. Give your child the gift of quality education.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/student/signup">
              <Button size="lg">Student Admission</Button>
            </Link>
            <Link to="/teacher/signup">
              <Button size="lg" variant="outline">Teacher Application</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
