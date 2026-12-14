import { useState, useEffect } from 'react';
import Page9Intro from '../../components/chapter-03/Page9Intro.jsx';
import LanguageComparison from '../../components/chapter-03/LanguageComparison.jsx';
import RealWorldApplications from '../../components/chapter-03/RealWorldApplications.jsx';
import Page9Ending from '../../components/chapter-03/Page9Ending.jsx';

function Page9() {

    const [page, setPage] = useState({});

    const fetchData = async () => {
        const response = await fetch("https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/chapter3/3");
        const data = await response.json();
        setPage(data);
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
        <Page9Intro page={page} />
        <LanguageComparison page={page} />
        <RealWorldApplications page={page} />
        <Page9Ending page={page} />
        </>
    );
}

export default Page9;