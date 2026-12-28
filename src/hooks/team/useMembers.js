import {useQuery} from "@tanstack/react-query";
import {getMembers} from "../../services/MemberServices";

export const useMembers = () => {
    return useQuery ({
        queryKey: ["members"],
        queryFn: getMembers ,
    });
};