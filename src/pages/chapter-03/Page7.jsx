import { useState, useEffect } from 'react';
import Page7Intro from '../../components/chapter-03/Page7Intro.jsx';
import InstructionComparison from '../../components/chapter-03/InstructionComparison.jsx';
import PunchedTape from '../../components/chapter-03/PunchedTape.jsx';
import Page7Ending from '../../components/chapter-03/Page7Ending.jsx';

function Page7() {

    const [page, setPage] = useState({});

    const fetchData = async () => {
    const response = await fetch("https://6b074b9758419b87a4381ec0.mockapi.io/api/v1/chapter3/1");
    const data = await response.json();
    setPage(data);
    }

    useEffect(() => {
      fetchData();
    }, []);
    
    return (
    <>
        <Page7Intro page={page} />
        <InstructionComparison page={page} />
        <PunchedTape page={page} />
        <Page7Ending page={page} />
    </>
    );
  }
  export default Page7;
