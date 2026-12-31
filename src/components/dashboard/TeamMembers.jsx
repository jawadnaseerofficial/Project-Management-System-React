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
        `Are you sure you want to delete ${member.name}?`,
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
      <div className="absolute left-[73rem] -bottom-[0.65rem] h-[30rem] bg-card w-[24.5rem] text-white rounded-2xl shadow-md border border-gray-400 hover:border-gray-300 hover:scale-101 duration-200 flex flex-col">
        <div className="shrink-0 flex justify-center items-center h-16 border-b border-gray-600 mb-1">
          <h2 className="font-semibold text-lg">Team</h2>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 pb-4">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <div className="w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-300 text-sm">Loading team members...</p>
            </div>
          )}

          {error && <p className="text-red-400 text-center mt-8">{error}</p>}

          {!isLoading && !error && members.length === 0 && (
            <p className="text-gray-300 text-center mt-8">
              No team members found.
            </p>
          )}

          {!isLoading &&
            !error &&
            members.map((member) => (
              <div
                key={member.id}
                className="flex items-center justify-between gap-2 py-3 border-b border-gray-700/50"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="rounded-full aspect-square object-cover h-12 w-12 shrink-0"
                  />

                  <div className="min-w-0">
                    <h4 className="text-[14px] font-bold truncate">
                      {member.name}
                    </h4>

                    <p className="text-[10px] text-gray-400 mt-1 truncate">
                      {member.role}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 shrink-0 w-10 text-gray-800">
                  <Select
                    unstyled
                    isSearchable={false}
                    options={options}
                    value={selectedOptions[member.id] || null}
                    onChange={(option) => handleSelectChange(member.id, option)}
                    menuPortalTarget={document.body}
                    menuPosition="fixed"
                    components={{
                      IndicatorSeparator: () => null,
                      DropdownIndicator: () => null,
                    }}
                    placeholder="☰"
                    classNames={{
                      control: () =>
                        "flex items-center justify-center bg-hoverr rounded w-10 text-center py-2 cursor-pointer hover:bg-hoverr",
                      valueContainer: () => "flex justify-center",
                      menu: () =>
                        "mt-1 bg-transparent backdrop-blur-md cursor-pointer shadow-lg rounded overflow-hidden border border-white/10",
                      option: ({ isFocused }) =>
                        `text-center w-28 py-2 cursor-pointer text-white transition-colors ${
                          isFocused ? "bg-white/20" : "bg-transparent"
                        }`,
                    }}
                    styles={{
                      menuPortal: (base) => ({
                        ...base,
                        zIndex: 9999,
                        backgroundColor: "transparent",
                      }),
                      menu: (base) => ({
                        ...base,
                        backgroundColor: "rgba(20, 20, 30, 0.35)",
                        backdropFilter: "blur(12px)",
                      }),
                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused
                          ? "rgba(255,255,255,0.18)"
                          : "transparent",
                        color: "white",
                      }),
                    }}
                  />
                </div>
              </div>
            ))}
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
