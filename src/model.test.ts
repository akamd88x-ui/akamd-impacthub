import {expect,test} from 'vitest';import {metrics,csvCell,report} from './model';
test('empty metrics',()=>expect(metrics([])).toEqual({total:0,people:0,completion:0}));
test('aggregates programs',()=>expect(metrics([{id:'1',name:'A',beneficiaries:10,complete:true},{id:'2',name:'B',beneficiaries:5,complete:false}])).toEqual({total:2,people:15,completion:50}));
test('escapes CSV',()=>expect(csvCell('a"b')).toBe('"a""b"'));
test('protects formula cells',()=>expect(csvCell('=1+1')).toBe('"\'=1+1"'));
test('report header',()=>expect(report([])).toContain('Beneficiaries'));