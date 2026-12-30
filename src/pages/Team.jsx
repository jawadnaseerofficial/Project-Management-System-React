
import { useState } from "react";
import Navbar from "../components/Navbar";
import { useMembers } from "../hooks/team/useMembers";
import useDebounce from "../hooks/team/useDebounce";
import MemberSearch from "../components/team/MemberSearch";
import AssignWorkButton from "../components/team/AssignWorkButton";
import AssignWorkModal from "../components/team/AssignWorkModal";
import MemberDetailsModal from "../components/team/MemberDetailsModal";
import AddMemberButton from "../components/team/AddMemberButton";
import AddMemberModal from "../components/team/AddMemberModal";
import EditMemberModal from "../components/team/EditMemberModal";

function Team() {
  const [selectedMember, setSelectedMember] = useState(null);
  const [editingMember, setEditingMember] = useState(null);
  const [assignmentMember, setAssignmentMember] = useState(null);
  const [search, setSearch] = useState("");
  const [assignmentOpen, setAssignmentOpen] = useState(false);
  const [addMemberOpen, setAddMemberOpen] = useState(false);

  const debouncedSearch = useDebounce(search, 1000);

  const {
    data: members,
    isLoading,
    isFetching,
    isError,
    error,
  } = useMembers(debouncedSearch);

  const openAssignment = (member = null) => {
    setAssignmentMember(member);
    setAssignmentOpen(true);
  };

  const closeAssignment = () => {
    setAssignmentOpen(false);
    setAssignmentMember(null);
  };

  const openEditModal = () => {
    setEditingMember(selectedMember);
    setSelectedMember(null);
  };

  const closeEditModal = () => {
    setEditingMember(null);
  };

  return (
    <section className="bg-main min-h-screen w-screen">
      <Navbar />

      <div className="p-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-5 mb-8">
          <h1 className="text-3xl font-bold text-white">
            Team Members
          </h1>

          <div className="flex flex-wrap gap-3">
            <AddMemberButton
              onClick={() => setAddMemberOpen(true)}
            />

            <AssignWorkButton
              onClick={() => openAssignment()}
            />
          </div>
        </div>

        <div className="mb-10 flex justify-center">
          <MemberSearch onSearch={setSearch} />
        </div>

        {isLoading && (
          <p className="text-white">Loading members...</p>
        )}

        {isFetching && !isLoading && (
          <p className="text-blue-300 mb-4">
            Searching members...
          </p>
        )}

        {isError && (
          <p className="text-red-500">{error.message}</p>
        )}

        {!isLoading && !isError && members?.length === 0 && (
          <p className="text-white">No team members found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members?.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelectedMember(member)}
              className="bg-card rounded-xl p-5 flex items-center gap-4 cursor-pointer hover:shadow-xl hover:scale-[1.02] transition duration-200"
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xl font-bold">
                  {member.name.charAt(0).toUpperCase()}
                </div>
              )}

              <div>
                <h2 className="font-semibold text-white text-lg">
                  {member.name}
                </h2>

                <p className="text-gray-300">{member.role}</p>

                <p className="text-sm text-blue-300 mt-1">
                  View Details
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <MemberDetailsModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        onAssign={() => openAssignment(selectedMember)}
        onEdit={openEditModal}
      />

      <EditMemberModal
        member={editingMember}
        onClose={closeEditModal}
      />

      <AssignWorkModal
        isOpen={assignmentOpen}
        onClose={closeAssignment}
        member={assignmentMember}
        members={members || []}
      />

      <AddMemberModal
        isOpen={addMemberOpen}
        onClose={() => setAddMemberOpen(false)}
      />
    </section>
  );
}

export default Team;
