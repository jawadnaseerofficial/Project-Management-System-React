import {useQuery} from "@tanstack/react-query";
import {getMembers} from "../../services/MemberServices";


export const useMembers = (search = "") => {
    return useQuery ({
        queryKey: ["members", search],
        queryFn: () => getMembers(search),
    });
};