import React, { useState } from "react";
import { FaTimes, FaSearch } from "react-icons/fa";

// Temporary Alumni Data
const alumniData = [
  {
    id: 1,
    name: "Roshni Singh",
    graduationYear: "2024",
    className: "BCA",
    location: "Ambikapur",
    image: "/alumuni-img/img-1.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776651",
    email: "roshni.singh@example.com",
    percentage: "76%",
    job: "Frontend Developer at Wipro",
  },
  {
    id: 2,
    name: "Rohani Singh",
    graduationYear: "2023",
    className: "B.Sc.",
    location: "Latori",
    image: "/alumuni-img/img-2.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776652",
    email: "rohan.singh@example.com",
    percentage: "82%",
    job: "Software Engineer at Infosys",
  },
  {
    id: 3,
    name: "Khusi Verma",
    graduationYear: "2022",
    className: "B.Sc. B.Ed.",
    location: "Surajpur",
    image: "/alumuni-img/img-3.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776653",
    email: "aarav.verma@example.com",
    percentage: "88%",
    job: "Data Scientist at TCS",
  },
  {
    id: 4,
    name: "Aarav Sharma",
    graduationYear: "2021",
    className: "B.Com.",
    location: "Mendra",
    image: "/alumuni-img/img-4.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776654",
    email: "priya.sharma@example.com",
    percentage: "85%",
    job: "Clerk at State Bank of India",
  },
  {
    id: 5,
    name: "Amit Yadav",
    graduationYear: "2020",
    className: "BBA",
    location: "Khaliba",
    image: "/alumuni-img/img-5.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776655",
    email: "amit.yadav@example.com",
    percentage: "78%",
    job: "Police Officer",
  },
  {
    id: 6,
    name: "Bhupendra Patel",
    graduationYear: "2019",
    className: "B.A.",
    location: "Kulhari",
    image: "/alumuni-img/img-6.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776656",
    email: "sneha.patel@example.com",
    percentage: "80%",
    job: "Assistant Professor",
  },
  {
    id: 7,
    name: "Vikas Dubey",
    graduationYear: "2018",
    className: "DCA",
    location: "Balsedi",
    image: "/alumuni-img/img-7.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776657",
    email: "vikas.dubey@example.com",
    percentage: "75%",
    job: "Engineer at PWD",
  },
  {
    id: 8,
    name: "Rahul Mishra",
    graduationYear: "2017",
    className: "BA",
    location: "Pratapur",
    image: "/alumuni-img/img-8.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776658",
    email: "anjali.mishra@example.com",
    percentage: "88%",
    job: "IAS Officer",
  },
  {
    id: 9,
    name: "Rahul Tiwari",
    graduationYear: "2016",
    className: "BCA",
    location: "Karwan",
    image: "/alumuni-img/img-9.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776659",
    email: "rahul.tiwari@example.com",
    percentage: "79%",
    job: "Railway TT",
  },
  {
    id: 11,
    name: "Arjun Mehta",
    graduationYear: "2014",
    className: "B.Tech",
    location: "Bilaspur",
    image: "/alumuni-img/img-11.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776661",
    email: "arjun.mehta@example.com",
    percentage: "84%",
    job: "Software Engineer at Tech Mahindra",
  },
  {
    id: 12,
    name: "Ankush Gupta",
    graduationYear: "2013",
    className: "MCA",
    location: "Raigarh",
    image: "/alumuni-img/img-12.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776662",
    email: "pooja.gupta@example.com",
    percentage: "89%",
    job: "System Analyst at HCL",
  },
  {
    id: 13,
    name: "Sanjay Kumar",
    graduationYear: "2012",
    className: "MBA",
    location: "Korba",
    image: "/alumuni-img/img-13.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776663",
    email: "sanjay.kumar@example.com",
    percentage: "77%",
    job: "Marketing Manager at Reliance",
  },
  {
    id: 14,
    name: "Ananya Reddy",
    graduationYear: "2011",
    className: "B.Arch",
    location: "Bhilai",
    image: "/alumuni-img/img-14.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776664",
    email: "ananya.reddy@example.com",
    percentage: "91%",
    job: "Urban Planner",
  },
  {
    id: 15,
    name: "Rajesh Khanna",
    graduationYear: "2010",
    className: "LLB",
    location: "Janjgir",
    image: "/alumuni-img/img-15.png",
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776665",
    email: "rajesh.khanna@example.com",
    percentage: "82%",
    job: "Criminal Lawyer",
  },
  {
    id: 16,
    name: "Divya Iyer",
    graduationYear: "2009",
    className: "M.Sc",
    location: "Kanker",
    image: "/alumuni-img/img-16.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776666",
    email: "divya.iyer@example.com",
    percentage: "88%",
    job: "Research Scientist",
  },
  {
    id: 17,
    name: "Vikram Singh",
    graduationYear: "2008",
    className: "BBA",
    location: "Dhamtari",
    image: "/alumuni-img/img-17.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776667",
    email: "vikram.singh@example.com",
    percentage: "79%",
    job: "Entrepreneur",
  },
  {
    id: 18,
    name: "Preeti Choudhary",
    graduationYear: "2007",
    className: "BDS",
    location: "Mahasamund",
    image: "/alumuni-img/img-18.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776668",
    email: "preeti.choudhary@example.com",
    percentage: "93%",
    job: "Dentist",
  },
  {
    id: 19,
    name: "Manish Agarwal",
    graduationYear: "2006",
    className: "B.Pharma",
    location: "Kondagaon",
    image: "/alumuni-img/img-19.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776669",
    email: "manish.agarwal@example.com",
    percentage: "81%",
    job: "Pharmacist",
  },
  {
    id: 20,
    name: "Swati Joshi",
    graduationYear: "2005",
    className: "B.Ed",
    location: "Gariaband",
    image: "/alumuni-img/img-20.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776670",
    email: "swati.joshi@example.com",
    percentage: "85%",
    job: "School Principal",
  },
  {
    id: 21,
    name: "Deepak Sharma",
    graduationYear: "2004",
    className: "BAMS",
    location: "Balod",
    image: "/alumuni-img/img-21.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776671",
    email: "deepak.sharma@example.com",
    percentage: "76%",
    job: "Ayurvedic Doctor",
  },
  {
    id: 22,
    name: "Shreya Malhotra",
    graduationYear: "2003",
    className: "BPT",
    location: "Baloda Bazar",
    image: "/alumuni-img/img-22.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776672",
    email: "shreya.malhotra@example.com",
    percentage: "89%",
    job: "Physiotherapist",
  },
  {
    id: 23,
    name: "Alok Pandey",
    graduationYear: "2002",
    className: "BHMCT",
    location: "Bemetara",
    image: "/alumuni-img/img-23.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776673",
    email: "alok.pandey@example.com",
    percentage: "83%",
    job: "Hotel Manager",
  },
  {
    id: 24,
    name: "Aadi Singhania",
    graduationYear: "2001",
    className: "BFA",
    location: "Sukma",
    image: "/alumuni-img/img-24.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776674",
    email: "kavita.singhania@example.com",
    percentage: "90%",
    job: "Art Curator",
  },
  {
    id: 25,
    name: "Devika Shastri",
    graduationYear: "2000",
    className: "LLM",
    location: "Bijapur",
    image: "/alumuni-img/img-25.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776675",
    email: "ravi.shastri@example.com",
    percentage: "87%",
    job: "High Court Judge",
  },
  {
    id: 26,
    name: "Nidhi Gupta",
    graduationYear: "1999",
    className: "M.Tech",
    location: "Narayanpur",
    image: "/alumuni-img/img-26.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776676",
    email: "nidhi.gupta@example.com",
    percentage: "92%",
    job: "AI Researcher",
  },
  {
    id: 27,
    name: "Karan Kapoor",
    graduationYear: "1998",
    className: "B.Sc",
    location: "Dantewada",
    image: "/alumuni-img/img-27.jpg", // Updated to .jpg
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776677",
    email: "karan.kapoor@example.com",
    percentage: "84%",
    job: "Wildlife Photographer",
  },
  {
    id: 28,
    name: "Yogesh Rao",
    graduationYear: "1997",
    className: "MSW",
    location: "Koriya",
    image: "/alumuni-img/img-23.jpg", // Kept as .png
    linkedin: "#",
    twitter: "#",
    instagram: "#",
    phone: "+91 9988776678",
    email: "sunita.rao@example.com",
    percentage: "88%",
    job: "Social Worker",
  },
];

const AlumniList = () => {
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortYear, setSortYear] = useState("");
  const [sortClass, setSortClass] = useState("");

  // Filter Alumni Based on Search, Graduation Year, and Class
  const filteredAlumni = alumniData
    .filter((alumni) =>
      Object.values(alumni)
        .join(" ")
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    )
    .filter((alumni) => (sortYear ? alumni.graduationYear === sortYear : true))
    .filter((alumni) => (sortClass ? alumni.className === sortClass : true));

  return (
    <div className="bg-[#F7F7F7] min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center text-[#854836] mb-8">
          Alumni Network
        </h1>

        {/* Search and Sort Controls */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
          {/* Search Bar */}
          <div className="relative w-full md:w-1/3">
            <FaSearch className="absolute left-3 top-3 text-gray-500" />
            <input
              type="text"
              placeholder="Search by Name, Year, Location, Job..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFB22C]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Sort by Graduation Year */}
          <select
            className="w-full md:w-1/4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFB22C]"
            value={sortYear}
            onChange={(e) => setSortYear(e.target.value)}
          >
            <option value="">Sort by Graduation Year</option>
            {[...new Set(alumniData.map((a) => a.graduationYear))].map(
              (year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              )
            )}
          </select>

          {/* Sort by Class */}
          <select
            className="w-full md:w-1/4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FFB22C]"
            value={sortClass}
            onChange={(e) => setSortClass(e.target.value)}
          >
            <option value="">Sort by Class</option>
            {[...new Set(alumniData.map((a) => a.className))].map(
              (className) => (
                <option key={className} value={className}>
                  {className}
                </option>
              )
            )}
          </select>
        </div>

        {/* Alumni Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredAlumni.length > 0 ? (
            filteredAlumni.map((alumni) => (
              <div
                key={alumni.id}
                onClick={() => setSelectedAlumni(alumni)}
                className="bg-white shadow-lg rounded-lg p-6 text-center cursor-pointer hover:scale-105 transition"
              >
                <img
                  src={alumni.image}
                  alt={alumni.name}
                  className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-[#FFB22C]"
                />
                <h2 className="mt-4 text-xl font-semibold text-[#1f1f1f]">
                  {alumni.name}
                </h2>
                <p className="text-gray-600">
                  {alumni.className} - {alumni.graduationYear}
                </p>
                <p className="text-gray-500 text-sm">{alumni.location}</p>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full">
              No alumni found.
            </p>
          )}
        </div>
      </div>

      {/* Popup Modal */}
      {selectedAlumni && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center px-4">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full relative">
            <button
              onClick={() => setSelectedAlumni(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-red-500"
            >
              <FaTimes className="text-2xl" />
            </button>
            <img
              src={selectedAlumni.image}
              alt={selectedAlumni.name}
              className="w-32 h-32 mx-auto rounded-full object-cover border-4 border-[#FFB22C]"
            />
            <h2 className="mt-4 text-2xl font-semibold text-[#1f1f1f] text-center">
              {selectedAlumni.name}
            </h2>
            <p className="text-gray-600 text-center">
              {selectedAlumni.className} - {selectedAlumni.graduationYear}
            </p>
            <p className="text-gray-500 text-sm text-center">
              {selectedAlumni.location}
            </p>

            <div className="mt-4 space-y-2 text-center">
              <p>📧 {selectedAlumni.email}</p>
              <p>📞 {selectedAlumni.phone}</p>
              <p>🎓 {selectedAlumni.percentage} Graduation</p>
              <p>💼 {selectedAlumni.job}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniList;
