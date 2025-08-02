import React from 'react';
import './css/ProfilePage.css';
import './css/Achievements.css';

const ProfilePage = () => {
  const userProfile = {
    name: "Nawaf Rayhan",
    email: "fayaz7rg@gmail.com",
    avatar: "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%20fill%3D%22none%22%20shape-rendering%3D%22auto%22%20width%3D%22512%22%20height%3D%22512%22%3E%3Cmetadata%20xmlns%3Ardf%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2F02%2F22-rdf-syntax-ns%23%22%20xmlns%3Axsi%3D%22http%3A%2F%2Fwww.w3.org%2F2001%2FXMLSchema-instance%22%20xmlns%3Adc%3D%22http%3A%2F%2Fpurl.org%2Fdc%2Felements%2F1.1%2F%22%20xmlns%3Adcterms%3D%22http%3A%2F%2Fpurl.org%2Fdc%2Fterms%2F%22%3E%3Crdf%3ARDF%3E%3Crdf%3ADescription%3E%3Cdc%3Atitle%3ECroodles%20-%20Doodle%20your%20face%3C%2Fdc%3Atitle%3E%3Cdc%3Acreator%3Evijay%20verma%3C%2Fdc%3Acreator%3E%3Cdc%3Asource%20xsi%3Atype%3D%22dcterms%3AURI%22%3Ehttps%3A%2F%2Fwww.figma.com%2Fcommunity%2Ffile%2F966199982810283152%3C%2Fdc%3Asource%3E%3Cdcterms%3Alicense%20xsi%3Atype%3D%22dcterms%3AURI%22%3Ehttps%3A%2F%2Fcreativecommons.org%2Flicenses%2Fby%2F4.0%2F%3C%2Fdcterms%3Alicense%3E%3Cdc%3Arights%3ERemix%20of%20%E2%80%9ECroodles%20-%20Doodle%20your%20face%E2%80%9D%20(https%3A%2F%2Fwww.figma.com%2Fcommunity%2Ffile%2F966199982810283152)%20by%20%E2%80%9Evijay%20verma%E2%80%9D%2C%20licensed%20under%20%E2%80%9ECC%20BY%204.0%E2%80%9D%20(https%3A%2F%2Fcreativecommons.org%2Flicenses%2Fby%2F4.0%2F)%3C%2Fdc%3Arights%3E%3C%2Frdf%3ADescription%3E%3C%2Frdf%3ARDF%3E%3C%2Fmetadata%3E%3Cmask%20id%3D%22viewboxMask%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%220%22%20ry%3D%220%22%20x%3D%220%22%20y%3D%220%22%20fill%3D%22%23fff%22%20%2F%3E%3C%2Fmask%3E%3Cg%20mask%3D%22url(%23viewboxMask)%22%3E%3Crect%20fill%3D%22%234fd3e8%22%20width%3D%22256%22%20height%3D%22256%22%20x%3D%220%22%20y%3D%220%22%20%2F%3E%3Cpath%20d%3D%22M75%2097.4a66.3%2066.3%200%200%201%206-18.2c2.8-4.9%208.8-9.3%2016.2-12.9a90.8%2090.8%200%200%201%2026.4-7.5c19-2.5%2040.1.4%2053.4%2013.9.3%200%20.5.3.7.5a38.4%2038.4%200%200%201%205.5%2023.8c.9%200%201.9%200%202.9.2%201.5.5%202.9%201.6%204%203.4.6%201%20.8%202.4.9%203.7%200%201.4%200%202.9-.3%204.3-.6%203-1.6%206-3%208.2-2.2%203.7-4.6%204.7-6.2%205h-.2l-2.1%2015c-4.2%2027.3-11%2049.4-19.2%2064.9-4%207.7-8.5%2014-13.1%2018.3a26.6%2026.6%200%200%201-14.4%207.9c-8.8%201.2-24.8-4.6-41.3-35.6a168.2%20168.2%200%200%201-17.8-69.7%207%207%200%200%201-4.4-2.3%2013.7%2013.7%200%200%201-3.3-6.7c-1.4-6.7-.5-11.3%201.8-14%202-2.4%205-3%207.5-2.2Z%22%20fill%3D%22%23ffffff%22%2F%3E%3Cg%20stroke%3D%22%23000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M182.8%2098.1c2.3-.3%205-.3%206.8%202.9%201.8%203.2.1%2011-2.3%2015-2%203.5-4.2%204.3-5.4%204.5M74%2098.7c-4.3-2-11.1%201.2-8.4%2014.6%201.1%205.2%204.6%208.4%207.1%208%22%2F%3E%3Cpath%20d%3D%22M81%2079.4c-14.7%2029-6%2082.7%2010.6%20114.3%2016.6%2031.6%2032.4%2036.8%2040.4%2035.7%2018.5-2.6%2037.9-36.2%2046.3-92.3C184%2099.5%20184%2083%20177.1%2073%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(117%20128)%22%3E%3Cpath%20d%3D%22M21.7%2010c5%204%2012%2023%206%2029S19%2034.3%2014%2034.3c-5.1%200-9%206-8.5-1%20.4-5.6%204-5.5%204.7-5.8%22%20stroke%3D%22%23000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(62%20148)%22%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(97%20191)%22%3E%3Cpath%20d%3D%22M19.5%2010c-1.3%202.1.4%207.7%2015.3%206.8%2014.9-1%2019-9%2014.5-8.8-6.2.2-10.7%204.2-20.1%202-3.4-.7-8.5-2-9.7%200Z%22%20stroke%3D%22%23000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(0%20-31)%22%3E%3Cg%20stroke%3D%22%23000000%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M74%2067.7c-4.4%2016%201.5%2023%201.5%2026.3%200%203.3%204.2-19.4%206.4-31.9l-3%2040.1%209.9-43.1-3.4%2047.8%209.7-49.8-3%2052.2c.3-4.2%206.6-37.3%209.6-54.5L99%20109.3l9.3-52.2-1.4%2052.2%208.7-52.2-2%2054.8%209.4-54.8-1.5%2054.8%207.6-52.2V112l7.7-48.8v48.8l7-46.3c-.8%2017.6-.5%2050.3%200%2046.3l6.5-44.2-.9%2044.2%207.3-41.3-.8%2041.3%206.7-39v35.7l6-33.7-1.3%2033.7%206-28.6.7%2027%203-27%201.3%2021.2%204.4-17v18%22%20stroke-width%3D%226%22%2F%3E%3Cpath%20d%3D%22M178.2%20107.6c-17.1%2010-88.5%209.2-100.1-3.8-17.8-20-9.9-38.6%201.8-43.4%2011.6-4.8%2021.1-14%2057.6%200%2036.6%2014%2053.2%2018.7%2050%2038.7-3%2020-23.9%2025.6-46.4%2021-22.6-4.6-52.1%2010.1-59.7-3.3-1-1.6-2.7-5.7-1.5-9.2%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M184%20108.4c4-8.8%2015.3-28%2028.6-34.8%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M190%20101.5a36%2036%200%200%200%2019.6-9.4c7-7.7%2014-15.8%2012-22.6-1.8-6.9-12.2%201-17.1.5-5-.5-20.3%2025.2-18.5%2032.5%22%20stroke-width%3D%223%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(70%20157)%22%3E%3C%2Fg%3E%3Cg%20transform%3D%22translate(72%2080)%22%3E%3Cg%20stroke%3D%22%23000%22%20stroke-width%3D%223%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M23.2%2017.6c1.6.8%206%201.7%2011.2%201.3%204.5-.4%206.5-1.5%207.8-2.9M75.2%2015c2.1%201.9%205.9%202.3%208.3%202.3%202.3.1%205%200%207.1-.4M4%2018.5%2017.7%2026M48.2%2029.8A31.5%2031.5%200%200%201%2068.7%2028M96.9%2025.6c2.5-1.3%2010.6-7.7%2013.1-9.6M18.1%2026.6c-.3%203.7-1.7%2015.6%200%2017.6%202.6%203%2027.8-1%2029.5-1.5%201.6-.6%202-8.8-.5-15.4-2.2-5.5-20.8-3.1-28.4-1.8%22%2F%3E%3Cpath%20d%3D%22m19.5%2031.9%202.8-5.4c-.8%203.3-3%2011-2.8%2012%20.3%201.2%205.7-12.6%206.3-12.6.6.1-4.5%2016-4.5%2017s6-17%206.9-17c.9%200-4.2%2015.6-3.6%2016.5.6%201%205.4-16%206.2-16.9.7-.9-4.3%2018.2-3.4%2018.1.8%200%206.1-21%206.9-19%20.7%202-4.9%2021.2-3%2019.5%202-1.6%205.4-21%206.8-19.5%201.4%201.5-3.6%2020-2.4%2019.5%201.3-.5%204.6-17.6%205.2-17.6.6%200-1%2017.1-.5%2017.1s3.3-14%203.7-15.1c.3-1.2%201-.5%201%203.4-.1%203-1.3%209-1.6%2011l3-7.6M70.8%2033l2.8-7c-.8%203.3-2.3%2010-2%2010.9.2%201.2%205-11.5%205.5-11.4.6%200-3.5%2013.1-3.5%2014%200%201%205-14%205.9-14%20.9%200-3.6%2014.8-3%2015.7.6.9%204.8-15.3%205.6-16.2.7-.9-4.3%2018.2-3.4%2018.1.8%200%206.1-21%206.9-19%20.7%202-5.1%2020.7-3.2%2019%202-1.6%205.6-20.5%207-19%201.4%201.5-3.6%2020-2.4%2019.6C88.3%2043%2091.6%2026%2092.2%2026c.6%200-1%2017-.5%2017s2.7-12.7%203-13.9c.4-1.1%201.3-.5%201.2%203.3%200%203.1-.8%207.9-1.1%209.9l3-7.6%22%2F%3E%3Cpath%20d%3D%22M70.5%2024.8c6-2.7%2022.2-1%2025.2%200%203.8%201.1%203.6%2014.7%203.3%2018-.4%203.4-22.1.2-26.8%200-3.7-.1-3-12.7-2.1-17.6%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E",
    role: "Student",
    joinedDate: "July 2025",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    completedQuizzes: 15,
    averageScore: 85,
    recentActivity: [
      { type: "quiz", subject: "Mathematics", score: 90, date: "2025-07-28" },
      { type: "quiz", subject: "Physics", score: 85, date: "2025-07-25" },
      { type: "quiz", subject: "Chemistry", score: 80, date: "2025-07-22" }
    ]
  };

  return (
    <div className="profile-container">
        <br /><br /><br /><br />
      <div className="profile-header">
        <div className="profile-avatar-section">
          <img src={userProfile.avatar} alt="Profile" className="profile-avatar" />
          <button className="edit-avatar-btn">Change Photo</button>
        </div>
        <div className="profile-info-section">
          <h1 className='profile-name'>{userProfile.name}</h1>
          <p className="profile-email">{userProfile.email}</p>
          <p className="profile-role">{userProfile.role}</p>
          <p className="join-date">Joined {userProfile.joinedDate}</p>
        </div>
      </div>

      <div className="profile-content">
        <div className="profile-stats">
          <div className="stat-card">
            <h3>Completed Quizzes</h3>
            <p className="stat-number">{userProfile.completedQuizzes}</p>
          </div>
          <div className="stat-card">
            <h3>Average Score</h3>
            <p className="stat-number">{userProfile.averageScore}%</p>
          </div>
          <div className="stat-card">
            <h3>Subjects</h3>
            <p className="stat-number">{userProfile.subjects.length}</p>
          </div>
        </div>

        <div className="achievements-section">
          <div className="achievement-card">
            <div className="achievement-icon">🏆</div>
            <h3 className="achievement-title">Quiz Master</h3>
            <p className="achievement-desc">Completed 15+ quizzes with an average score above 80%</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">⭐</div>
            <h3 className="achievement-title">Perfect Score</h3>
            <p className="achievement-desc">Achieved 100% in 3 different subject quizzes</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">🎯</div>
            <h3 className="achievement-title">Consistent Learner</h3>
            <p className="achievement-desc">Completed quizzes in 3 consecutive days</p>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">📚</div>
            <h3 className="achievement-title">Subject Explorer</h3>
            <p className="achievement-desc">Attempted quizzes in all available subjects</p>
          </div>
        </div>

        <div className="profile-sections">
          <section className="subjects-section">
            <h2>My Subjects</h2>
            <div className="subjects-list">
              {userProfile.subjects.map((subject, index) => (
                <div key={index} className="subject-tag">
                  {subject}
                </div>
              ))}
            </div>
          </section>

          <section className="recent-activity">
            <h2>Recent Activity</h2>
            <div className="activity-list">
              {userProfile.recentActivity.map((activity, index) => (
                <div key={index} className="activity-card">
                  <div className="activity-info">
                    <h3>{activity.subject} Quiz</h3>
                    <p>Score: {activity.score}%</p>
                  </div>
                  <p className="activity-date">
                    {new Date(activity.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
