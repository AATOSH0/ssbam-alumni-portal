import React from "react";

const galleryData = [
  {
    year: 2025,
    url: "https://scontent.fidr4-3.fna.fbcdn.net/v/t39.30808-6/400323257_842171941035630_3882351727190513835_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=f727a1&_nc_ohc=C1M9rDZ35u4Q7kNvgFFDUxv&_nc_oc=AdjVU_71SAR6TdtHYDpvHkpfx1kEZFsVrY0nyEvBpnXlDhLuV-3hNZ1a_zroHP6TEUeiQMSTVe0f5KGe4iuU4Mj7&_nc_zt=23&_nc_ht=scontent.fidr4-3.fna&_nc_gid=A8ZSDocKwDCjs3gfjENm1YW&oh=00_AYBD8VgW1pDklbezA5-iKTcWC0hUamqOFDerqMZjoo6XyQ&oe=67BCA23B",
  },
  {
    year: 2018,
    url: "https://scontent.fidr4-2.fna.fbcdn.net/v/t39.30808-6/276100466_3191643097749659_5632856606480556362_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=f727a1&_nc_ohc=dyFV5qys9rIQ7kNvgFvM8dN&_nc_oc=AdglVDLFsdzHfZReWihdiYuLWU8qQlo-c3keDqB6n4lC84GCY9t5V-UT0kbIX_hj6d6hNkofY-AbpRFQe9fD7mmO&_nc_zt=23&_nc_ht=scontent.fidr4-2.fna&_nc_gid=AYN7Y18f1TVsaQzBY1a-xd5&oh=00_AYCB7XBvQn4qOC-65ewO0dImDLRbqQkgwaebEKVYH32-YA&oe=67BC8F08",
  },
  {
    year: 2021,
    url: "https://scontent.fidr4-1.fna.fbcdn.net/v/t39.30808-6/408483990_859977239255100_76883494392540253_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=f727a1&_nc_ohc=pQHXtrJ_h10Q7kNvgHjVGLo&_nc_oc=AdjitzCPhuEpQvbaG2l25K6v_uroxZR9iReBbdq2_2015gYDCuXGJZhowG8T1XVUjfQdMZ3fiIsmlau2LBP5I_hk&_nc_zt=23&_nc_ht=scontent.fidr4-1.fna&_nc_gid=A5fHjyewcAgcyEG-be3_Nxu&oh=00_AYD-OSxsc7eQbgzf3sOpJvQaY67y33zhAaCcy5IPXIcl3w&oe=67BC91D3",
  },
];

// Sorting gallery data in descending order by year
const sortedGallery = [...galleryData].sort((a, b) => b.year - a.year);

const MemoriesImg = () => {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-black">Alumni Memories</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {sortedGallery.map((image, index) => (
            <img
              key={index}
              src={image.url}
              alt={`Alumni ${image.year}`}
              className="w-full h-52 object-cover rounded-lg shadow-md"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MemoriesImg;
