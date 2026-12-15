import ApplicationCard from './ApplicationCard.jsx';

const RealWorldApplications = ({ page }) => {

    return (
        <section className="bg-[#F1EFE7] text-black p-6 md:p-12">
            <p className="text-blue-700 text-xs font-mono mb-4">{page.applicationsLabel}</p>
            <h2 className="text-4xl font-bold mb-8">{page.applicationsTitle}</h2>

            <div className="flex flex-col md:flex-row justify-between">
                {page.applications && page.applications.map((application) => (
                    <ApplicationCard
                        key={application.id}
                        application={application}
                    />

                ))}
            </div>
        </section>
    );
}

export default RealWorldApplications;