function Pagination({
    currentPage,
    totalPages,
    setCurrentPage
}) {

    if(totalPages<=1){

        return null;

    }

    const pages=[];

    for(let i=1;i<=totalPages;i++){

        pages.push(i);

    }

    return(

        <div className="d-flex justify-content-center mt-4">

            <button
                className="btn btn-outline-primary me-2"
                disabled={currentPage===1}
                onClick={()=>setCurrentPage(currentPage-1)}
            >

                Previous

            </button>

            {

                pages.map(page=>(

                    <button

                        key={page}

                        className={
                            page===currentPage
                            ?"btn btn-primary me-2"
                            :"btn btn-outline-primary me-2"
                        }

                        onClick={()=>setCurrentPage(page)}

                    >

                        {page}

                    </button>

                ))

            }

            <button
                className="btn btn-outline-primary"
                disabled={currentPage===totalPages}
                onClick={()=>setCurrentPage(currentPage+1)}
            >

                Next

            </button>

        </div>

    );

}

export default Pagination;