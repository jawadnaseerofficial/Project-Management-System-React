
import Select from "react-select";
import { useState } from "react";
import { useMembers } from "../../hooks/useMembers";

const TeamMembers = () => {
  const [selectedOptions, setSelectedOptions] = useState({});

  const { data: members, isLoading, isError, error } = useMembers();

  const options = [
    { value: "View", label: "View" },
    { value: "Delete", label: "Delete" },
    { value: "Hide", label: "Hide" },
  ];

  const handleSelectChange = (id, option) => {
    setSelectedOptions((prev) => ({ ...prev, [id]: option }));
  };

  if (isLoading) {
    return <p className="text-white">Loading team members...</p>;
  }

  if (isError) {
    return (
      <p className="text-red-500">
        Error loading members: {error.message}
      </p>
    );
  }

  return (
    <div>
      <div className="flex absolute left-[77rem] bottom-[4.3rem] h-[30rem] bg-card w-[30rem] justify-center text-white rounded-2xl shadow-md border border-gray-400 hover:border-gray-300 hover:scale-101 duration-200">
        <h2 className="relative left-[10rem] top-4">Team Members</h2>

        <div className="flex flex-col gap-4">
          {members?.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between w-full relative right-[7rem] top-[4rem]"
            >
              <div className="flex items-center gap-3">
                <img
                  src={member.image}
                  alt={member.name}
                  className="rounded-full aspect-square object-cover h-12 w-12"
                />

                <div>
                  <h4 className="text-[14px] w-[16rem] mb-6 font-bold">
                    {member.name}
                  </h4>

                  <p className="text-[10px] w-[14rem] left-[3.8rem] top-6 absolute">
                    {member.role}
                  </p>
                </div>
              </div>

              <div className="absolute w-[6rem] left-[24rem] text-gray-800 overflow-visible">
                <Select
                  unstyled
                  isSearchable={false}
                  options={options}
                  value={selectedOptions[member.id] || null}
                  onChange={(option) =>
                    handleSelectChange(member.id, option)
                  }
                  components={{
                    IndicatorSeparator: () => null,
                    DropdownIndicator: () => null,
                  }}
                  placeholder="☰"
                  classNames={{
                    control: () =>
                      "flex items-center bg-hoverr rounded w-10 text-center py-2 cursor-pointer hover:bg-hoverr",
                    valueContainer: () => "flex",
                    menu: () =>
                      "absolute z-10 mt-1 relative right-6 bg-white cursor-pointer shadow overflow-visible",
                    option: ({ isFocused }) =>
                      `text-center w-[20rem] py-2 cursor-pointer text-gray-800 ${
                        isFocused ? "bg-hoverr" : "bg-white"
                      }`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TeamMembers;