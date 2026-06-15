export function countQueue(queue: any[]) {
    let rooms = 0;
    let discover = 0;

    for (const item of queue) {
        if (item.Workspace === "rooms") rooms++;
        else discover++;
    }

    return { rooms, discover };
}