import ReactPaginate from "react-paginate";

const Pagination = ({ pageCount, handlePageClick }) => {
  const shouldHidePagination = pageCount <= 1;
  if (shouldHidePagination) {
    return null;
  }

  return (
    <ReactPaginate
      previousLabel={"←"}
      nextLabel={"→"}
      breakLabel={"..."}
      pageCount={pageCount}
      marginPagesDisplayed={2}
      pageRangeDisplayed={5}
      onPageChange={handlePageClick}
      containerClassName="flex items-center justify-center gap-2 mt-6"
      pageClassName="flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-200"
      previousClassName="flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-200"
      nextClassName="flex items-center justify-center w-8 h-8 rounded-md border border-gray-300 hover:bg-gray-200"
      activeClassName="bg-blue-500 text-white"
      disabledClassName="opacity-50 cursor-not-allowed"
      initialPage={0}
      disableInitialCallback={true}
    />
  );
};

export default Pagination;