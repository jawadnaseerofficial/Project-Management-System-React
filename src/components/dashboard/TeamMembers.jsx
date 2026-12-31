
import Select from "react-select";
import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

import useTeamMembersStore from "../../store/teamMembersStore";
import MemberDetailsModal from "../team/MemberDetailsModal";

const TeamMembers = () => {
  const [selectedOptions, setSelectedOptions] = useState({});
  const [selectedMember, setSelectedMember] = useState(null);
  const [activeMember, setActiveMember] = useState(null);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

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

  const closeDeleteModal = () => {
    if (isDeleting) return;

    setActiveMember(null);
    setDeleteError("");
  };

  const handleSelectChange = (id, option) => {
    if (!option) return;

    const member = members.find((item) => item.id === id);

    if (!member) return;

    if (option.value === "View") {
      setSelectedMember(member);
    }

    if (option.value === "Delete") {
      setActiveMember(member);
      setDeleteError("");
    }

    setSelectedOptions((prev) => ({
      ...prev,
      [id]: null,
    }));
  };

  const handleDelete = async () => {
    if (!activeMember || isDeleting) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      await removeMember(activeMember.id);
      setActiveMember(null);
    } catch (err) {
      setDeleteError(
        err?.response?.data?.message ||
          err?.message ||
          "Unable to delete this team member."
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <div className="absolute left-[73rem] bottom-[1.3rem] h-[30rem] bg-card w-[24.5rem] text-white rounded-2xl shadow-md border border-gray-400 hover:border-gray-300 hover:scale-101 duration-200 flex flex-col">

        <div className="shrink-0 flex justify-center items-center h-16 border-b border-gray-600 mb-1">
          <h2 className="font-semibold text-lg">Team</h2>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 pb-4">

          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <div className="w-8 h-8 border-4 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-300 text-sm">
                Loading team members...
              </p>
            </div>
          )}

          {error && (
            <p className="text-red-400 text-center mt-8">{error}</p>
          )}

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
                    onChange={(option) =>
                      handleSelectChange(member.id, option)
                    }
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

                      valueContainer: () =>
                        "flex justify-center",

                      menu: () =>
                        "mt-1 bg-white cursor-pointer shadow-xl rounded-lg overflow-hidden border border-gray-200 min-w-[110px]",

                      option: ({ isFocused, isSelected }) =>
                        `text-center w-full px-4 py-2 text-sm cursor-pointer transition-colors ${
                          isFocused || isSelected
                            ? "bg-card text-white"
                            : "bg-white text-gray-800"
                        }`,
                    }}
                    styles={{
                      menuPortal: (base) => ({
                        ...base,
                        zIndex: 9999,
                      }),

                      menu: (base) => ({
                        ...base,
                        width: "110px",
                        minWidth: "110px",
                        backgroundColor: "white",
                        right: 0,
                        left: "auto",
                      }),

                      option: (base, state) => ({
                        ...base,
                        backgroundColor: state.isFocused || state.isSelected
                          ? "var(--color-card, #27272a)"
                          : "white",
                        color: state.isFocused || state.isSelected
                          ? "white"
                          : "#1f2937",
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

      {activeMember && (
        <div className="fixed inset-0 z-[70] bg-black/60 flex items-center justify-center p-4">
          <div className="bg-card text-white w-full max-w-md rounded-xl border border-gray-600 shadow-xl p-6">

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-red-500/15 text-red-400 flex items-center justify-center">
                <Trash2 size={20} />
              </div>

              <h2 className="text-xl font-bold">
                Delete Team Member
              </h2>
            </div>

            <p className="text-sm text-gray-300 leading-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">
                {activeMember.name}
              </span>
              ? This action cannot be undone.
            </p>

            {deleteError && (
              <p className="text-red-400 text-sm mt-3">
                {deleteError}
              </p>
            )}

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={closeDeleteModal}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg bg-gray-600 hover:bg-gray-700 text-sm disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-sm disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Delete Member"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default TeamMembers;
