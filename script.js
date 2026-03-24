import { createWalletClient, createPublicClient, http, custom, getContract } from "https://esm.sh/viem";
import { sepolia } from "https://esm.sh/viem/chains";

let currentAccount = null;

const walletClient = createWalletClient({
    chain: sepolia,
    transport: custom(window.ethereum),
});

const publicClient = createPublicClient({
    chain: sepolia,
    transport: custom(window.ethereum), // Možeš koristiti i http() za čitanje, ali custom je lakše jer već imaš MetaMask
});

// Funkcija za dobijanje MetaMask naloga
async function getAccounts() {
    try {
        const accounts = await walletClient.requestAddresses();
        console.log("Connected account provera:", accounts);
        return accounts;
    } catch (error) {
        console.error("Error fetching accounts:", error);
        return [];
    }
}

// Pokretanje funkcije nakon što se dokument učita
document.addEventListener("DOMContentLoaded", async () => {
   
    const accounts = await getAccounts();
    if (accounts.length === 0) {
        console.error("No accounts found.");
        return;
    }

    const [address] = accounts;
    console.log("Connected account:", address);
    currentAccount = address;


    // Osluškivanje promene MetaMask naloga
    window.ethereum.on('accountsChanged', function (accounts) {
        if (accounts.length === 0) {
            console.error("No accounts found.");
            return;
        }

        const [newAddress] = accounts;
        console.log("Connected accountTest:", newAddress);
        currentAccount = newAddress;

        // Ažuriraj prikaz na osnovu novog naloga
        updateView(newAddress);
    });


    const AccessControlABI = [
    {
        "inputs": [],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },

    // ----------- READ (view) MAPPING FUNKCIJE -----------

    {
        "inputs": [
        { "internalType": "address", "name": "", "type": "address" }
        ],
        "name": "userRoles",
        "outputs": [
        { "internalType": "uint8", "name": "", "type": "uint8" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" },
        { "internalType": "uint8", "name": "", "type": "uint8" }
        ],
        "name": "groupAccessToShow",
        "outputs": [
        { "internalType": "bool", "name": "", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "address", "name": "", "type": "address" },
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "name": "hasTicket",
        "outputs": [
        { "internalType": "bool", "name": "", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "address", "name": "", "type": "address" },
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "name": "specialApproval",
        "outputs": [
        { "internalType": "bool", "name": "", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "name": "ticketLimit",
        "outputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "name": "soldTickets",
        "outputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "", "type": "uint256" }
        ],
        "name": "emergencyAccess",
        "outputs": [
        { "internalType": "bool", "name": "", "type": "bool" }
        ],
        "stateMutability": "view",
        "type": "function"
    },

    // ----------- WRITE FUNKCIJE -----------

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" },
        { "internalType": "uint256", "name": "_limit", "type": "uint256" }
        ],
        "name": "setTicketLimit",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "address", "name": "_user", "type": "address" },
        { "internalType": "uint8", "name": "_role", "type": "uint8" }
        ],
        "name": "setUserRole",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" },
        { "internalType": "uint8", "name": "_role", "type": "uint8" }
        ],
        "name": "grantAccessToShow",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" },
        { "internalType": "uint8", "name": "_role", "type": "uint8" }
        ],
        "name": "revokeAccessFromShow",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" }
        ],
        "name": "buyTicket",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "address", "name": "_user", "type": "address" },
        { "internalType": "uint256", "name": "_showId", "type": "uint256" }
        ],
        "name": "approveSpecialAccess",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" }
        ],
        "name": "activateEmergencyAccess",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },

    {
        "inputs": [
        { "internalType": "uint256", "name": "_showId", "type": "uint256" }
        ],
        "name": "emergencyBuyTicket",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [
            {
            "internalType": "uint256",
            "name": "showId",
            "type": "uint256"
            }
        ],
        "name": "cancelTicket",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    }

    ];


    const AccessControlAddress = "0xc6A888829eC44eF21Fc6C2fd796E8FB62e01EA95";
    const AccessControlInstance = getContract({
        address: AccessControlAddress,
        abi: AccessControlABI,
        client: walletClient,
    });

    updateView(address);



    async function handleSetTicketLimit(showId, limit) {
        try {
            await switchToSepolia();

            const hash = await AccessControlInstance.write.setTicketLimit(
                [ BigInt(showId), BigInt(limit) ],
                { account: currentAccount }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });
        
        } catch (error) {
            console.error("Greška pri postavljanju limita:", error);
        }
    }
    
    async function handleSetUserRole(userAddress, role) {
        try {
            // role treba da bude broj (0 - kupac, 1 - student, 2 - admin)
            const hash = await AccessControlInstance.write.setUserRole([
                userAddress, 
                BigInt(role)
            ],
            {
                account: currentAccount,
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });

        } catch (error) {
            console.error("Greška pri dodeli uloge:", error);
        }
    }

    async function handleGrantAccess(showId, role) {
        try {
            console.log(`Odobravanje pristupa za Show ID: ${showId}, Role: ${role}...`);
            
            const hash = await AccessControlInstance.write.grantAccessToShow([
                BigInt(showId), 
                parseInt(role)
            ],
            {
                account: currentAccount, 
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });
    
        } catch (error) {
            console.error("Greška pri dodeli pristupa:", error);
        }
    }

    async function handleRevokeAccess(showId, role) {
        try {
            const hash = await AccessControlInstance.write.revokeAccessFromShow([
                BigInt(showId),
                parseInt(role)
            ],
            {
                account: currentAccount,
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });

            console.log("Pristup ukinut! Hash:", hash);
        } catch (error) {
            console.error("Greška pri ukidanju pristupa:", error);
        }
    }

    async function checkGroupAccess(showId, role) {
        try {
            const hasAccess = await AccessControlInstance.read.groupAccessToShow([
                BigInt(showId),
                parseInt(role)
            ]);

            console.log(`Da li grupa ${role} ima pristup predstavi ${showId}?`, hasAccess);
            return hasAccess; // Vraća true ili false
        } catch (error) {
            console.error("Greška pri proveri pristupa:", error);
        }
    }

    async function handleBuyTicket(showId) {
        try {
            console.log(`Pokušaj rezervacije karte za predstavu ID: ${showId}...`);
            const hash = await AccessControlInstance.write.buyTicket([
                BigInt(showId)
            ],
            {
                account: currentAccount,
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });

        } catch (error) {
            console.error("Rezervacija nije uspela:", error);
        }
    }

    async function userHasTicket(userAddress, showId) {
        try {
            return await AccessControlInstance.read.hasTicket([
                userAddress,
                BigInt(showId)
            ]);
        } catch (err) {
            console.error("Greška u hasTicket:", err);
            return false;
        }
    }

    async function handleApproveSpecial(userAddress, showId) {
        try {
            const hash = await AccessControlInstance.write.approveSpecialAccess([
                userAddress, // String adresa korisnika
                BigInt(showId)
            ],
            {
                account: currentAccount,
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });

        } catch (error) {
            console.error("Greška pri odobravanju:", error);
        }
    }

    async function checkSpecialAccess(userAddress, showId) {
        try {
       
            const isApproved = await AccessControlInstance.read.specialApproval([
                userAddress,
                BigInt(showId)
            ]);

            console.log(`Korisnik ${userAddress} specijalan pristup:`, isApproved);
            return isApproved; // Vraća true ili false
        } catch (error) {
            console.error("Greška pri čitanju specijalnog pristupa:", error);
            return false;
        }
    }

    async function handleCancelTicket(showId) {
        try {
            console.log("Cancel ticket for show:", showId);

            const hash = await AccessControlInstance.write.cancelTicket([
            
                BigInt(showId)
            ],
            {
                account: currentAccount,
            }
            );

            console.log("Transakcija ceka potvrdu", hash);
            await publicClient.waitForTransactionReceipt({ hash });

        } catch (err) {
            console.error("Error canceling ticket:", err);
        }
    }

    async function showSoldTickets(showId) {
        try {
            return await AccessControlInstance.read.soldTickets([
                BigInt(showId)
            ]);
            console.error("Provera prodatih karata:");
        } catch (err) {
            console.error("Greška u hasTicket:", err);
            return false;
        }
    }



    async function switchToSepolia() {
        try {
            await window.ethereum.request({
                method: 'wallet_switchEthereumChain',
                params: [{ chainId: '0xaa36a7' }], // 11155111 u hex
            });
        } catch (error) {
            console.error("Greška pri promeni mreže:", error);
        }
    }

    async function displayUsers(users, currentUser) {
        const tableBody = document.querySelector("#usersTable tbody");
        const table = document.querySelector("#usersTable");
        const userInfoDiv = document.querySelector("#userInfo");
        const adminHeader = document.getElementById("adminHeader");
        tableBody.innerHTML = "";

        const currentUserRole = await getUserRole(currentUser.address);
        const textRole = roleToText(currentUserRole);
        
        if(currentUserRole !== 2){
            table.style.display = "none";
            userInfoDiv.style.display = "block";
            adminHeader.style.display = "none";

            document.getElementById("userName").textContent = currentUser.name;
            document.getElementById("userRole").textContent = textRole;
                                   
            return;
        }
        
        table.style.display = "table";
        userInfoDiv.style.display = "none";
        adminHeader.style.display = "block";

        for (const user of users) {
            const row = document.createElement("tr");

            const addressCell = document.createElement("td");
            addressCell.textContent = user.address;
            row.appendChild(addressCell);

            const nameCell = document.createElement("td");
            nameCell.textContent = user.name;
            row.appendChild(nameCell);

            const roleCell = document.createElement("td");
            user.role = await getUserRole(user.address);

            const select = document.createElement("select");
            select.className = "form-select form-select-sm";

            const roles = [
                { val: 0, text: "Kupac" },
                { val: 1, text: "Student" },
                { val: 2, text: "Admin" }
            ];

            roles.forEach(r => {
                const opt = document.createElement("option");
                opt.value = r.val;
                opt.textContent = r.text;
                if (user.role === r.val) opt.selected = true;
                select.appendChild(opt);
            });

            select.addEventListener("change", async (e) => {
                const newRole = parseInt(e.target.value);
                await handleSetUserRole(user.address, newRole);
            });

            roleCell.appendChild(select);
            row.appendChild(roleCell);
            tableBody.appendChild(row);
        }
    }

    async function displayShows(shows, currentUser) {
        const container = document.getElementById("showsContainer");
        container.innerHTML = ""; // očisti prethodni prikaz

        for (const show of shows){
            const card = document.createElement("div");
            card.className = "show-card";

            const title = document.createElement("h3");
            title.textContent = show.title;

            const img = document.createElement("img");
            img.src = show.image;
            img.alt = show.title;
            img.style.width = "75px";

            const desc = document.createElement("p");
            desc.textContent = show.description;

            const genre = document.createElement("p");
            genre.innerHTML = `<strong>Žanr:</strong> ${show.genre}`;

            const accessInfo = document.createElement("p");

            const role = await getUserRole(currentUser.address);
            const hasAccess = show.accessMap[role];
            const hasAccessBool = Boolean(hasAccess);
            console.log("Kliknuto dugme za show:", role);
          
            if(hasAccess === true) {
                accessInfo.style.color = "green";
                accessInfo.textContent = "✔ Imate pristup ovoj predstavi";
            } else {
                accessInfo.style.color = "red";
                accessInfo.textContent = "✖ Nemate pristup ovoj predstavi";
            }
            
            const ticketLimit = document.createElement("p");
            ticketLimit.innerHTML = `<strong>Slobodne karte:</strong> ${show.ticketLimit}`;

            const soldTickets = document.createElement("p");
            soldTickets.innerHTML = `<strong>Prodate karte:</strong> ${show.soldTickets}`;

            const buyBtn = document.createElement("button");
            buyBtn.textContent = "Kupi kartu";

            const availableTickets = Number(show.ticketLimit) - Number(show.soldTickets);

           
            if (!hasAccessBool) {
                buyBtn.disabled = true;
                buyBtn.textContent = "🚫 Nemate pristup";
                buyBtn.style.opacity = "0.5";
            }
            else if (availableTickets <= 0) {
                buyBtn.disabled = true;
                buyBtn.textContent = "❌ Nema karata";
                buyBtn.style.opacity = "0.5";
            }
            else {
                buyBtn.disabled = false;
                buyBtn.textContent = "🎟️ Kupi kartu";

                buyBtn.addEventListener("click", async () => {
                    console.log("Kliknuto dugme za show:", show.id);
                    await handleBuyTicket(show.id);

                    await updateView(currentAccount);
                });
            }
            if (show.userHasTicket) {
                buyBtn.disabled = true;
                buyBtn.textContent = "✔ Već imate kartu";
                buyBtn.style.opacity = "0.5";
            }


            card.appendChild(title);
            card.appendChild(img);
            card.appendChild(desc);
            card.appendChild(genre);
            //card.appendChild(roles);
            card.appendChild(accessInfo);
            card.appendChild(ticketLimit);
            card.appendChild(soldTickets);
            card.appendChild(buyBtn);


            container.appendChild(card);
        };
    }

    async function displayMyTickets(shows, currentUser) {
        const container = document.getElementById("myTicketsContainer");
        container.innerHTML = "";

        let hasAny = false;

        for (const show of shows) {

            if (show.userHasTicket || show.hasSpecialAccess === true) {
                hasAny = true;

                const item = document.createElement("div");
                item.className = "my-ticket-item";

                const title = document.createElement("strong");
                title.textContent = show.title;
                item.appendChild(title);
                console.log("Provera specijalnog prisustva 1:", item);

                if(show.userHasTicket){
                    const status = document.createElement("span");
                    status.textContent = " ✔ Kupljena karta";
                    status.style.color = "green";
                    status.style.marginLeft = "10px";

                    const cancelBtn = document.createElement("button");
                    cancelBtn.textContent = "Otkaži kartu";
                    cancelBtn.style.marginLeft = "15px";

                    cancelBtn.addEventListener("click", () => {
                        handleCancelTicket(show.id);
                    });

                    item.appendChild(status);
                    item.appendChild(cancelBtn);
                    console.log("Provera specijalnog prisustva 2:", item);
                }

                if(show.hasSpecialAccess){
                    const specialStatus = document.createElement("span");
                    specialStatus.style.marginTop = "5px"; 

                    if(show.hasSpecialAccess === true){
                            specialStatus.textContent = " Specijalan pristup omogućen";
                            specialStatus.style.color = "gold";
                            specialStatus.style.fontWeight = "bold";
                    } else {
                            specialStatus.textContent = "Standardna karta";
                            specialStatus.style.color = "gray";
                        }

                    item.appendChild(specialStatus);
                    console.log("Provera specijalnog prisustva 3:", item);

                }

                container.appendChild(item);
            }
        };

        if (!hasAny) {
            container.innerHTML = "<p>Nemate kupljenih karata.</p>";
        }
    }

    function roleToText(role) {
        switch (role) {
            case 0: return "Kupac";
            case 1: return "Student";
            case 2: return "Admin";
            default: return "Nepoznata uloga";
        }
    }

    async function getTicketLimit(showId) {
        
        if (!AccessControlInstance) {
            console.error("AccessControlInstance nije inicijalizovan!");
            return 0;
        }
        const limit = await AccessControlInstance.read.ticketLimit([
            BigInt(showId)
        ]);
        console.log("Current limit:", limit);

        return Number(limit);
    }

    async function getUserRole(address) {
        if (!AccessControlInstance) return 0;

        const role = await AccessControlInstance.read.userRoles([address]);
        return Number(role);
    }



    document.getElementById("btnSetTicketLimit")?.addEventListener("click", async () => {
        const showId = document.getElementById("showIdLimit").value;
        const limit = document.getElementById("ticketLimitInput").value;

        await handleSetTicketLimit(showId, limit);
        await updateView(currentAccount);
    });

    document.getElementById("btnGrantAccess")?.addEventListener("click", async () => {
        const showId = document.getElementById("accessShowId").value;
        const role = document.getElementById("accessRole").value;

        await handleGrantAccess(showId, role);
        await updateView(currentAccount);
    });

    document.getElementById("btnRevokeAccess")?.addEventListener("click", async () => {
        const showId = document.getElementById("accessShowId").value;
        const role = document.getElementById("accessRole").value;

        await handleRevokeAccess(showId, role);
        await updateView(currentAccount);
    });

    document.getElementById("btnApproveSpecial")?.addEventListener("click", () => {
        const user = document.getElementById("specialUserAddress").value;
        const showId = document.getElementById("specialShowId").value;

        if (!user || !showId) {
            alert("Popuni adresu i ID predstave");
            return;
        }

        handleApproveSpecial(user, showId);
    });

    document.getElementById("btnCheckSpecial")?.addEventListener("click", async () => {
        const user = document.getElementById("specialUserAddress").value;
        const showId = document.getElementById("specialShowId").value;
        const resultEl = document.getElementById("specialAccessResult");

        if (!user || !showId) {
            alert("Popuni adresu i ID predstave");
            return;
        }

        const hasAccess = await checkSpecialAccess(user, showId);

        resultEl.textContent = hasAccess
            ? "✅ Korisnik ima specijalni pristup"
            : "❌ Korisnik nema specijalni pristup";

        resultEl.style.color = hasAccess ? "green" : "red";
    });



    async function updateView(address) {
        console.log("Current address PROBA proba:", address);

        const users = [
            { address: "0xDd8EF4c66DcB6519Ebeb1a214a18923c74aBb82b", name: "Glavni Admin" },
            { address: "0x1041854d80895c1B8A6DE35682e3a4e21Bf8405b", name: "Marko (Student)" },
            { address: "0x5413c279787e43a8cf2a8BEcDe9De5C486760E85", name: "Jelena (Kupac)" },
        ];

        const shows = [
            {
                id: 1,
                title: "Gospođa Ministarka",
                description: "Komedija Branislava Nušića.",
                genre: "Komedija",
                image: "images/Gospodja-Ministarka.jpg",
              //  soldTickets: 3
            },
            {
                id: 2,
                title: "Labudovo Jezero",
                description: "Klasičan balet Petra Iljiča Čajkovskog.",
                genre: "Balet",
                image: "images/plakat_final.jpg",
               // soldTickets: 0
            },
            {
                id: 3,
                title: "Hamlet",
                description: "Šekspirova najpoznatija tragedija.",
                genre: "Tragedija",
                image: "images/hamlet.jpg",
                //soldTickets: 17
            }
        ];

        for (const show of shows) {
            show.ticketLimit = await getTicketLimit(show.id);
            show.soldTickets = await showSoldTickets(show.id);
            show.hasSpecialAccess = await checkSpecialAccess(address, show.id);

            show.accessMap = {};

            for (const role of [0, 1, 2]) {
                show.accessMap[role] = await checkGroupAccess(show.id, role);
            }
        }

        for (const show of shows) {
            show.userHasTicket = await userHasTicket(address, show.id);
        }

        const currentUser = users.find(u => 
            u.address.toLowerCase() === address.toLowerCase()
        ) || users[0];

        // Selektuj admin sekciju
        const adminSection = document.getElementById('admin-section');

        if (currentUser && currentUser.name === "Glavni Admin") {
            adminSection.style.display = 'block'; // Prikaži
        } else {
            adminSection.style.display = 'none';  // Sakrij za sve ostale
        }

        console.log("Current address curnetUser:", currentUser);

        //getAccounts();
        displayUsers(users, currentUser);
        displayShows(shows, currentUser);
        displayMyTickets(shows, currentUser);
      
    }

});