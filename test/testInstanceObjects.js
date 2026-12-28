// instanceObjects of io-package.json: every state needs its parent objects, listed before the state

const { expect } = require('chai');
const { instanceObjects } = require('../io-package.json');

const PARENT_TYPES = ['channel', 'folder', 'device'];

describe('instanceObjects', () => {
    it('lists the parent objects of every state before the state', () => {
        const states = instanceObjects.filter(obj => obj.type === 'state');
        expect(states.length).to.be.greaterThan(0);
        for (const state of states) {
            const parts = state._id.split('.');
            for (let i = 1; i < parts.length; i++) {
                const parentId = parts.slice(0, i).join('.');
                const parentIndex = instanceObjects.findIndex(obj => obj._id === parentId);
                expect(parentIndex, `${parentId} above ${state._id}`).to.be.at.least(0);
                expect(PARENT_TYPES, `type of ${parentId}`).to.include(instanceObjects[parentIndex].type);
                expect(parentIndex, `${parentId} before ${state._id}`).to.be.lessThan(instanceObjects.indexOf(state));
            }
        }
    });
});
