import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Club from './models/Club.js';
import Event from './models/Event.js';
dotenv.config();

const clubs = [
 { name:'CodeCrafters', college:'Northstar College', category:'Technical', description:'Build apps, compete in hackathons, and learn software engineering together.', email:'codecrafters@northstar.edu', members:82, tags:['coding','hackathons','web'] },
 { name:'Raga & Rhythm', college:'Northstar College', category:'Music', description:'A welcoming community for vocalists, instrumentalists, and music lovers.', email:'music@northstar.edu', members:46, tags:['music','performances'] },
 { name:'Green Campus Collective', college:'Riverdale Institute', category:'Social Service', description:'Student-led sustainability, volunteering, and community impact projects.', email:'green@riverdale.edu', members:61, tags:['environment','volunteering'] },
 { name:'Frame by Frame', college:'Riverdale Institute', category:'Photography', description:'Photo walks, storytelling, editing workshops, and campus coverage.', email:'photo@riverdale.edu', members:38, tags:['photography','media'] },
 { name:'StageWorks', college:'Eastview University', category:'Drama & Dance', description:'Theatre, choreography, stage design, and creative collaboration.', email:'stage@eastview.edu', members:55, tags:['theatre','dance'] },
 { name:'Entrepreneurship Cell', college:'Eastview University', category:'Entrepreneurship', description:'Turn student ideas into prototypes through mentoring and pitch events.', email:'ecell@eastview.edu', members:73, tags:['startups','innovation'] },
 { name:'Slam Society', college:'Lakeside College', category:'Literary', description:'Debates, poetry, writing circles, quizzes, and public speaking.', email:'slam@lakeside.edu', members:42, tags:['debate','writing'] },
 { name:'Campus United', college:'Lakeside College', category:'Sports', description:'Organizes friendly tournaments, fitness meets, and inter-college leagues.', email:'sports@lakeside.edu', members:90, tags:['sports','fitness'] }
];
await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campusclubconnect');
await Club.deleteMany({});
await Event.deleteMany({});
await Club.insertMany(clubs);
await Event.insertMany([
 { title:'Inter-College Buildathon', description:'A collaborative 12-hour buildathon for mixed-college teams.', date:new Date(Date.now()+7*86400000), venue:'Innovation Hub, Northstar College', college:'Northstar College', hostClub:'CodeCrafters', category:'Technical', contactEmail:'codecrafters@northstar.edu' },
 { title:'Green Campus Action Day', description:'Join student clubs for clean-up, planting, and sustainability ideas.', date:new Date(Date.now()+14*86400000), venue:'Main Quad, Riverdale Institute', college:'Riverdale Institute', hostClub:'Green Campus Collective', category:'Social Service', contactEmail:'green@riverdale.edu' },
 { title:'Open Mic Across Campuses', description:'Music, poetry, and performance night featuring visiting clubs.', date:new Date(Date.now()+21*86400000), venue:'Auditorium, Eastview University', college:'Eastview University', hostClub:'Raga & Rhythm', category:'Music', contactEmail:'music@northstar.edu' }
]);
console.log('Seeded sample clubs and events.');
await mongoose.disconnect();
