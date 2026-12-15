// Each object follows the same INPUT -> PROCESS -> OUTPUT pattern.
export const objects = [
    {
        number: '01',
        name: 'SMART DOOR LOCK',
        type: 'ACCESS SYSTEM',
        image: '/images/chapter-02/embedded-lock.jpg',
        alt: 'A smart electronic door lock',
        description: 'The lock makes a decision every time somebody asks to enter.',
        input: 'A person enters an access code.',
        process: 'The controller checks the code against its stored settings.',
        output: 'A small motor unlocks the latch if access is approved.'
    },
    {
        number: '02',
        name: 'THERMOSTAT',
        type: 'CLIMATE CONTROL',
        image: '/images/chapter-02/embedded-thermostat.jpg',
        alt: 'A digital smart thermostat',
        description: 'The thermostat continuously responds to changes in the room.',
        input: 'A sensor measures the temperature.',
        process: 'The controller compares the reading to the selected target.',
        output: 'Heating or cooling switches on or off when needed.'
    },
    {
        number: '03',
        name: 'WASHING MACHINE',
        type: 'HOME AUTOMATION',
        image: '/images/chapter-02/embedded-washer.jpg',
        alt: 'A modern washing machine',
        description: 'The washer coordinates many small decisions during a wash cycle.',
        input: 'Buttons and sensors report the chosen cycle and current conditions.',
        process: 'The controller follows the programmed washing sequence.',
        output: 'Motors, water valves and indicators operate at the right time.'
    }
]



// for fast refresh, we can use the following code to get the objects array from the console, because eslint gave an error when I tried to import it into the console.