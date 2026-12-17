function RecentActivities() {
  const memberss = [
    {
      id: "1",
      name: "Jawad Naseer",
      updation: "Updated the Project Details",
      time: "1hr ago",
      image:
        "https://ca.slack-edge.com/T032G2YREG3-U0CJVLJ9ZSL-310431f0912a-512",
    },

    {
      id: "2",
      name: "Zaigham Ali",
      updation: "Pushed to Github after Code Refinement",
      time: "2hr ago",
      image:
        "https://ca.slack-edge.com/T032G2YREG3-U08BHE02J7N-2a804eaf4600-72",
    },

    {
      id: "3",
      name: "Hanzala Mahmood",
      updation: "Testing NAHJ Endpoints",
      time: "2hr ago",
      image:
        "https://ca.slack-edge.com/T032G2YREG3-U035KPJ3Y8G-349f04edd54c-192",
    },

    {
      id: "4",
      name: "Ozair Zafar",
      updation: "Developing Agent AI for Support Chatbot in NAHJ",
      time: "3hr ago",
      image:
        "https://ca.slack-edge.com/T032G2YREG3-U0BJE7YKAMQ-gb1046ee28cc-192",
    },

    {
      id: "5",
      name: "Muhammad Ahmad Mudassar",
      updation: "working to control unnecessary rendering on frontend",
      time: "5hr ago",
      image:
        "https://ca.slack-edge.com/T032G2YREG3-U0C0C40GXV2-369b510a6d93-512",
    },
  ];

  return (
    <div className=" bg-card w-full max-h-full h-[30rem] ml-40 max-w-[60rem] mx-auto px-4 text-white overflow-hidden mt-10 rounded-2xl border hover:border-gray-300 border-gray-400 hover:scale-101 duration-200 overflow-hidden">
      <div>
        <h2 className=" mt-5 text-center ">Recent Acitivites</h2>
        <div className="border-b-[1px] w-fit pr-[100vh] py-3" />
      </div>

      <div>
        {memberss.map((member) => (
          <div
            key={member.id}
            className="flex items-center w-full relative top-6 rounded-sm hover:bg-[hsl(137.8_8.7%_61.4%)]
"
          >
            <div>
              <img
                src={member.image}
                alt={member.name}
                className="aspect-square rounded-full object-center w-12 h-12 m-2 "
              />
            </div>

            <div className="ml-2 text-[14px] font-bold">
              <h2>{member.name}</h2>
              <p className="text-[12px] font-normal">{member.updation}</p>
            </div>

            <div className="ml-auto mr-2  text-right">{member.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivities;
