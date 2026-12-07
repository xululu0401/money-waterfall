const test=require('node:test');const assert=require('node:assert/strict');const {calc}=require('../core.js');
const base={exit:1000,people:[{name:'优先层A',invested:500,multiple:1.5},{name:'普通层B',invested:300,multiple:1}]};
test('完整退出额先满足优先再分普通',()=>{const r=calc(base);assert.equal(r.rows[0].paid,750);assert.equal(r.rows[1].paid,250);assert.equal(r.remaining,0)});
test('足额退出时普通层按剩余金额分配且不重复',()=>{const r=calc({...base,exit:2000});assert.equal(r.rows[0].paid,750);assert.equal(r.rows[1].paid,1250);assert.equal(r.distributed,2000)});
test('不足时优先层显示缺口',()=>{const r=calc({...base,exit:400});assert.equal(r.rows[0].paid,400);assert.equal(r.rows[0].shortfall,350);assert.equal(r.unmet,true)});
test('多普通层按投入比例分配',()=>{const r=calc({exit:1000,people:[{name:'优先',invested:200,multiple:1.5},{name:'甲',invested:100,multiple:1},{name:'乙',invested:300,multiple:1}]});assert.equal(r.rows[1].paid,175);assert.equal(r.rows[2].paid,525)});
test('非法输入拒绝',()=>{assert.throws(()=>calc({exit:-1,people:base.people}));assert.throws(()=>calc({exit:'',people:base.people}));assert.throws(()=>calc({exit:1,people:[]}))});
