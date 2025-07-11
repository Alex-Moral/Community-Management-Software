function CheckOther(oldMember, Map, Role) {
    for (const [RoleName, RoleID] of Map) {
        const HadRole = oldMember.roles.cache.has(RoleID);
        if(Role != RoleID && HadRole) return false;
    }
    return true;
};

module.exports = { CheckOther };