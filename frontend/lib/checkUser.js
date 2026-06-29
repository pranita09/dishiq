import { auth, currentUser } from "@clerk/nextjs/server"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

export const checkUser = async () => {
    const user = await currentUser();

    if (!user) {    
        console.log("User not found");
        return null
    }

    if(!STRAPI_API_TOKEN) {
        console.log("STRAPI_API_TOKEN is missing in the environment variables");
        return null
    }

    const { has } = await auth();
    const subscriptionTier = has({plan: "pro"}) ? "pro" : "free"; // pricing logic

    try {
        // check if user exists in Strapi
        const exisitingUserResponse = await fetch(`${STRAPI_URL}/api/users?filters[clerkId][$eq]=${user.id}`, {
            headers: {
                'Authorization': `Bearer ${STRAPI_API_TOKEN}`
            },
            cache: "no-store"
        });

        if(!exisitingUserResponse.ok) {
            const errorText = await exisitingUserResponse.text();
            console.error("Failed to fetch user from Strapi", errorText);
            return null;
        }

        const exisitingUserData = await exisitingUserResponse.json();

        if(exisitingUserData.length > 0) {
            const existingUser = exisitingUserData[0];
            
            // update subscription tier if it doesn't match
            if(existingUser.subscriptionTier !== subscriptionTier) {
                await fetch(`${STRAPI_URL}/api/users/${existingUser.id}`, {
                    method: "PUT",
                    headers: {
                        'Authorization': `Bearer ${STRAPI_API_TOKEN}`,
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ subscriptionTier })
                });
            }

            return {
                ...existingUser,
                subscriptionTier
            };
        }

        // Get authenticated role
        const rolesResponse = await fetch(`${STRAPI_URL}/api/users-permissions/roles`, {
            headers: {
                'Authorization': `Bearer ${STRAPI_API_TOKEN}`
            },
        });

        const rolesData = await rolesResponse.json();
        const authenticatedRole = rolesData.roles.find(role => role.type === "authenticated");

        if(!authenticatedRole) {
            console.error("Authenticated role not found");
            return null;
        }
        
        // create new user in Strapi
        const userData = {
            username: user.username || user.emailAddresses[0].emailAddress.split("@")[0],
            email: user.emailAddresses[0].emailAddress,
            password: `clerk_managed_${user.id}_${Date.now()}`,
            confirmed: true,
            blocked: false,
            role: authenticatedRole.id,
            clerkId: user.id,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            imageUrl: user.imageUrl || '',
            subscriptionTier,
        }
        const newUserResponse = await fetch(`${STRAPI_URL}/api/users`, {
            method: "POST",
            headers: {
                'Authorization': `Bearer ${STRAPI_API_TOKEN}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if(!newUserResponse.ok) {
            const errorText = await newUserResponse.text();
            console.error("Failed to create new user in Strapi", errorText);
            return null;
        }

        const newUser = await newUserResponse.json();
        return newUser;

    } catch (error) {
        console.error("Error checking user", error);
        return null
    }
}
