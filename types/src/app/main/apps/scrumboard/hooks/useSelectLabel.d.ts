type useSelectLabelProps = {
    boardId: string;
    id: string;
};
declare function useSelectLabel(props: useSelectLabelProps): import("../ScrumboardApi").ScrumboardLabel;
export default useSelectLabel;
