
import Select from "react-select";
import { useEffect, useState } from "react";
import useTeamMembersStore from "../../store/teamMembersStore";
import MemberDetailsModal from "../team/MemberDetailsModal";

const TeamMembers = () => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedMember, setSelectedMember] = useState(null);

  const members = useTeamMembersStore((state) => state.members);
  const hasLoaded = useTeamMembersStore((state) => state.hasLoaded);
  const isLoading = useTeamMembersStore((state) => state.isLoading);
  const error = useTeamMembersStore((state) => state.error);
  const fetchMembers = useTeamMembersStore((state) => state.fetchMembers);
  const removeMember = useTeamMembersStore((state) => state.removeMember);

  useEffect(() => {
    if (!hasLoaded) {
      fetchMembers();
    }
  }, [hasLoaded, fetchMembers]);

  const options = [
    { value: "View", label: "View" },
    { value: "Delete", label: "Delete" },
  ];

  const handleSelectChange = async (id, option) => {
    if (!option) return;

    const member = members.find((item) => item.id === id);

    if (option.value === "View") {
      setSelectedMember(member);
    }

    if (option.value === "Delete") {
      const confirmed = window.confirm(
        `Are you sure you want to delete ${member.name}?`
      );

      if (!confirmed) return;

      try {
        await removeMember(id);
      } catch (error) {
        window.alert(error.message || "Failed to delete member");
      }
    }

    setSelectedOptions((prev) => ({
      ...prev,
      [id]: null,
    }));
  };

  return (
    <>
      <div>
        <div className="flex absolute left-[73rem] -bottom-[0.65rem] h-[30rem] bg-card w-[24.5rem] justify-center text-white rounded-2xl shadow-md border border-gray-400 hover:border-gray-300 hover:scale-101 duration-200">

          <h2 className="relative font-semibold left-[10rem] top-4">
            Team
          </h2>

          <div className="flex flex-col gap-4">

            {isLoading && (
              <div className="flex flex-col items-center justify-center h-[20rem] w-full relative right-[5rem] top-[4rem] gap-3">
                <div className="w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-300 text-sm">
                  Loading team members...
                </p>
              </div>
            )}

            {error && (
              <p className="text-red-400 relative right-[5rem] top-[4rem]">
                {error}
              </p>
            )}

            {!isLoading && !error && members.length === 0 && (
              <p className="text-gray-300 relative right-[5rem] top-[4rem]">
                No team members found.
              </p>
            )}

            {!isLoading && !error && members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between w-full relative right-[2.5rem] top-[4rem]"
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
                        "flex items-center bg-hoverr rounded w-10 text-center py-2 relative right-[4.2rem] cursor-pointer hover:bg-hoverr",
                      valueContainer: () => "flex",
                      menu: () =>
                        "absolute z-10 mt-1 relative right-[5.5rem] bg-white cursor-pointer shadow overflow-visible",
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

      <MemberDetailsModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        showAssign={false}
      />
    </>
  );
};

export default TeamMembers;
