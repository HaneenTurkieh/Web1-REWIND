const ApplicationCard = ({ application }) => {

    return (
        <div className="w-full md:w-[32%] border border-gray-300 p-4 mb-6">
            <p className="text-blue-700 text-xs font-mono mb-4">{application.category}</p>
            <img src={application.image} alt={application.title}className="w-full h-[230px]"/>
            <h3 className="text-xl font-bold mt-4">{application.title}</h3>
            <p className="text-sm mt-4 leading-relaxed">{application.description}</p>
        </div>
    );
}

export default ApplicationCard;