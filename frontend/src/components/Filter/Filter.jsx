function Filter({
    category,
    setCategory,
    status,
    setStatus
}) {

    return (

        <div className="row">

            <div className="col-md-6">

                <select
                    className="form-select"
                    value={category}
                    onChange={(e)=>setCategory(e.target.value)}
                >

                    <option value="">All Category</option>

                    <option value="Sports">Sports</option>

                    <option value="Politics">Politics</option>

                    <option value="Technology">Technology</option>

                    <option value="Business">Business</option>

                </select>

            </div>

            <div className="col-md-6">

                <select
                    className="form-select"
                    value={status}
                    onChange={(e)=>setStatus(e.target.value)}
                >

                    <option value="">All Status</option>

                    <option value="Active">Active</option>

                    <option value="Inactive">Inactive</option>

                </select>

            </div>

        </div>

    );

}

export default Filter;