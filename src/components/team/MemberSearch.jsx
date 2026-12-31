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
        styles={{
          control: (base, state) => ({
            ...base,
            backgroundColor: "var(--color-card, #ffffff)",
            borderColor: state.isFocused ? "#2d4a31" : "#4b5563",
            borderRadius: "12px",
            minHeight: "46px",
            boxShadow: "none",
            "&:hover": {
              borderColor: "#2e4333",
            },
          }),
          input: (base) => ({
            ...base,
            color: "#ffffff",
          }),
          placeholder: (base) => ({
            ...base,
            color: "#ffffff",
            fontSize: "14px",
          }),
          menu: (base) => ({
            ...base,
            backgroundColor: "#6c8072",
            borderRadius: "10px",
            overflow: "hidden",
            zIndex: 50,
          }),
          menuList: (base) => ({
            ...base,
            padding: "4px",
          }),
          option: (base, state) => ({
            ...base,
            backgroundColor: state.isFocused ? "#526b58" : "#6c8072",
            color: "white",
            cursor: "pointer",
            fontSize: "14px",
            borderRadius: "6px",
          }),
          indicatorSeparator: () => ({
            display: "none",
          }),
          dropdownIndicator: (base) => ({
            ...base,
            color: "#ffffff",
          }),
          clearIndicator: (base) => ({
            ...base,
            color: "#9ca3af",
            cursor: "pointer",
          }),
        }}
      />
    </div>
  );
}

export default MemberSearch;