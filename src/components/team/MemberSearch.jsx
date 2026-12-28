import Select from "react-select";

function MemberSearch({ onSearch }) {
  const handleInputChange = (value, actionMeta) => {
    if (actionMeta.action === "input-change") {
      onSearch(value);
    }
  };

  return (
    <div className="w-full max-w-md">
      <Select
        options={[]}
        onInputChange={handleInputChange}
        placeholder="Search team members"
        isClearable
        isSearchable
        components={{ IndicatorSeparator: () => null }}
      />
    </div>
  );
}

export default MemberSearch;
